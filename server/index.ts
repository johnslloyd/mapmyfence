import 'dotenv/config';
import { DatabaseStorage } from "./storage";
import express, { type Request, Response, NextFunction } from "express";
import { serveStatic } from "./static";
import { createServer } from "http";
import { passport } from './auth';
import { authRouter } from './authRoutes';
import { registerRoutes } from "./routes";
import fs from "fs";
import path from "path";
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "@shared/schema";
import session from "express-session";
import connectPgSimple from "connect-pg-simple";

const app = express();
app.set("trust proxy", 1);
app.set("etag", false);
const httpServer = createServer(app);

// Real external origins this app talks to, in one place so the header (dev
// and prod) and the index.html meta tag can't silently drift apart.
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: blob: https://server.arcgisonline.com https://unpkg.com https://cdn.midjourney.com https://api.mapbox.com https://www.google-analytics.com https://www.googletagmanager.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "connect-src 'self' https://geocode.arcgis.com https://nominatim.openstreetmap.org https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com ws: wss:",
  "frame-src 'self'",
  "worker-src 'self' blob:",
].join("; ");

// Log startup time to verify new build is running
console.log(`[Startup] Server starting at ${new Date().toISOString()}`);

// Check for database configuration to catch common startup issues
if (!process.env.DATABASE_URL) {
  console.warn("[Startup] WARNING: DATABASE_URL is not set. Database operations will fail.");
}

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});
const db = drizzle(pool, { schema });

declare module "http" {
  interface IncomingMessage {
    rawBody: unknown;
  }
}

app.use(
  express.json({
    verify: (req, _res, buf) => {
      req.rawBody = buf;
    },
  }),
);

app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate");

  // Scoped to the actual external origins this app uses (map tiles, geocoding,
  // fonts, the dashboard hero image) instead of a wildcard. 'unsafe-inline' and
  // 'unsafe-eval' stay in script-src for Vite's dev-mode module system; tightening
  // those further needs a nonce-based rework, not a drop-in change.
  res.setHeader("Content-Security-Policy", CONTENT_SECURITY_POLICY);
  next();
});

// Setup Session and Passport
const PgSession = connectPgSimple(session);

app.use(session({
  store: new PgSession({
    pool,
    tableName: "session",
    createTableIfMissing: true,
  }),
  secret: process.env.SESSION_SECRET || "secret_key",
  resave: false,
  saveUninitialized: false,
  cookie: {
    // TLS is confirmed live on myyardmanager.johnlloyd.cloud (2026-09-04,
    // a real Let's Encrypt cert, verified directly) -- true in production
    // now, matching the same NODE_ENV convention already used elsewhere in
    // this file (see the error-response and CSP-override branches below).
    // Stays false in local dev, since a "secure" cookie is never sent by
    // the browser over plain http://localhost -- flipping it unconditionally
    // would silently break every local login test.
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax", // wasn't set at all before — a same-site-only default
    // that still allows normal top-level navigation (e.g. clicking a link
    // to the app from email/Slack) is a real, free CSRF-hardening step
    maxAge: 1000 * 60 * 60 * 24 * 30 // 30 days
  }
}));

app.use(passport.initialize());
app.use(passport.session());

(async () => {
  app.use(authRouter);

  app.get("/version", (_req, res) => {
    res.json({ version: "3.6", status: "Verbose Path Debugging" });
  });

  const storage = new DatabaseStorage(db);
  await registerRoutes(httpServer, app, storage);

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    let message = err.message || "Internal Server Error";

    // Handle Zod validation errors
    if (err.name === 'ZodError' && err.errors && err.errors.length > 0) {
      message = err.errors[0].message || "Validation error";
    } else if (process.env.NODE_ENV === "production" && status >= 500) {
      // Every intentional, user-facing error (bad password, expired
      // reset token, at the free-plan property limit, ...) is already
      // sent directly via its own res.status(...).json({...}) call in
      // the route handler — nothing that reaches this catch-all with a
      // 5xx is meant for a user to see. Found live: a raw Drizzle/
      // Postgres failure message (including the literal SQL, bound
      // params, and a user's email) was reaching the browser's Network
      // tab verbatim. The FULL error (with its real cause — connection
      // refused, unreachable network, whatever) still goes to
      // console.error below for whoever has server log access; the
      // client only ever gets a generic message for a real 500.
      message = "Something went wrong on our end. Please try again.";
    }

    console.error("Error:", err);
    res.status(status).json({ message });
  });

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (process.env.NODE_ENV === "production") {
    // Serve index.html for all non-API, non-static routes (SPA Fallback)
    // This allows us to strip any strict CSP meta tags injected by the build process
    app.use((req, res, next) => {
      if (req.path.startsWith("/api") || path.extname(req.path)) {
        return next();
      }

      console.log(`[CSP Debug] Intercepting request for: ${req.path}`);

      const potentialPaths = [
        path.join(process.cwd(), "dist/public/index.html"),
        path.join(process.cwd(), "dist/index.html"),
        path.join(__dirname, "public/index.html"), // Look relative to dist/index.cjs
        path.join(__dirname, "../dist/public/index.html"), // Fallback
      ];

      for (const indexPath of potentialPaths) {
        console.log(`[CSP] Checking path: ${indexPath}`);
        if (fs.existsSync(indexPath)) {
          let html = fs.readFileSync(indexPath, "utf-8");
          
          // Debug: Log that we found the file so we know the interceptor is working
          console.log(`[CSP] Found index.html at: ${indexPath}`);

          const before = html.length;
          // Broader regex: Match ANY meta tag that contains "Content-Security-Policy"
          html = html.replace(/<meta[\s\S]*?Content-Security-Policy[\s\S]*?>/gi, "");
          
          if (html.length !== before) {
            console.log("[CSP] Successfully stripped strict meta tag.");
          }

          // Force permissive CSP for the index.html file
          res.removeHeader("Content-Security-Policy");
          res.removeHeader("Content-Security-Policy-Report-Only");
          res.removeHeader("X-Content-Security-Policy");
          res.removeHeader("X-WebKit-CSP");

          const headers = {
            "Content-Type": "text/html",
            "Cache-Control": "no-cache, no-store",
            "Content-Security-Policy": CONTENT_SECURITY_POLICY,
            "Content-Length": String(Buffer.byteLength(html)),
          };
          res.writeHead(200, headers);
          return res.end(html);
        }
      }
      console.log("[CSP] WARNING: No index.html found in potential paths. Serving default static.");
      next();
    });
    serveStatic(app);
  } else {
    const { setupVite } = await import("./vite");
    await setupVite(httpServer, app);
  }

  // ALWAYS serve the app on the port specified in the environment variable PORT
  // Other ports are firewalled. Default to 5000 if not specified.
  // this serves both the API and the client.
  // It is the only port that is not firewalled.
  const port = parseInt(process.env.PORT || "5051", 10);
  httpServer.listen(
    {
      port,
      host: "0.0.0.0", // use this for hosting on VPS server
      // host: "127.0.0.1", // use this for local server on mac
      reusePort: true,  //use this for hosting on VP, bit comment out for local hosting on mac
    },
    () => {
      console.log(`serving on port ${port}`);
    },
  );
})();
