import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAdminSendProperty, SendPropertyError } from "@/hooks/use-admin";
import { UserX, CheckCircle2, Copy } from "lucide-react";

// Admin-only: hand this property (and everything under it) to an
// existing user's account. An ownership transfer, not a copy — the
// property leaves the admin's account. Three states: the email form,
// a "they need a free account first" screen when the email has no
// account (no shadow accounts are ever created), and a done screen.
// See CLAUDE.md "Admin: send a property to a user".
export function SendPropertyDialog({
  property,
  children,
}: {
  property: { id: number; name: string; address?: string | null };
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [noAccountEmail, setNoAccountEmail] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState<{ id: string; email: string; emailSent: boolean } | null>(null);
  const [copied, setCopied] = useState(false);
  const [, navigate] = useLocation();
  const { mutateAsync, isPending } = useAdminSendProperty();

  const signupUrl = `${window.location.origin}/register`;
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  function reset() {
    setEmail("");
    setNoAccountEmail(null);
    setError(null);
    setCopied(false);
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validEmail || isPending) return;
    setError(null);
    try {
      const result = await mutateAsync({ propertyId: property.id, email: email.trim() });
      setSent({ ...result.recipient, emailSent: result.emailSent });
    } catch (err) {
      if (err instanceof SendPropertyError && err.code === "no_account") {
        setNoAccountEmail(email.trim());
      } else {
        setError(err instanceof Error ? err.message : "Failed to send property");
      }
    }
  }

  function onOpenChange(next: boolean) {
    // Once sent, the property isn't the admin's anymore, so closing the
    // dialog leaves this page rather than showing a property they no
    // longer own.
    if (!next && sent) {
      navigate("/properties");
      return;
    }
    setOpen(next);
    if (!next) reset();
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        {sent ? (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-success" /> Sent to {sent.email}
              </DialogTitle>
              <DialogDescription>
                "{property.name}" is now in their account, with every fence line and gate.
                {sent.emailSent ? " We emailed them a link to it." : " The notification email didn't go out, so let them know yourself."}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter className="gap-2 sm:gap-0">
              <Button variant="outline" asChild>
                <Link href={`/admin/users/${sent.id}`}>View their account</Link>
              </Button>
              <Button onClick={() => navigate("/properties")}>Back to my properties</Button>
            </DialogFooter>
          </>
        ) : noAccountEmail ? (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <UserX className="w-5 h-5 text-muted-foreground" /> No account for {noAccountEmail}
              </DialogTitle>
              <DialogDescription>
                A property can only be sent to an existing PostPlotter account. Ask them to sign up
                for a free account with this email, then send it again. Nothing was sent, and the
                property is still on your account.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">Sign-up link to share</Label>
              <div className="flex gap-2">
                <Input readOnly value={signupUrl} className="font-mono text-xs" />
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  aria-label="Copy sign-up link"
                  onClick={() => {
                    navigator.clipboard?.writeText(signupUrl).then(() => setCopied(true)).catch(() => {});
                  }}
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
              {copied && <p className="text-xs text-muted-foreground">Copied.</p>}
            </div>
            <DialogFooter className="gap-2 sm:gap-0">
              <Button variant="outline" onClick={() => onOpenChange(false)}>Close</Button>
              <Button onClick={() => { setNoAccountEmail(null); setCopied(false); }}>Try another email</Button>
            </DialogFooter>
          </>
        ) : (
          <form onSubmit={onSubmit} className="space-y-4">
            <DialogHeader>
              <DialogTitle>Send to a user</DialogTitle>
              <DialogDescription>
                Moves "{property.name}" and all its projects, fence lines and gates into another
                user's account. It leaves your account. They need an existing PostPlotter account.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-1.5">
              <Label htmlFor="send-property-email">Their account email</Label>
              <Input
                id="send-property-email"
                type="email"
                autoFocus
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(null); }}
                placeholder="name@example.com"
              />
              {error && <p className="text-sm text-destructive">{error}</p>}
            </div>
            <DialogFooter>
              <Button
                type="submit"
                aria-disabled={!validEmail || isPending}
                className={!validEmail || isPending ? "opacity-50 pointer-events-none" : ""}
              >
                {isPending ? "Sending…" : "Send property"}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
