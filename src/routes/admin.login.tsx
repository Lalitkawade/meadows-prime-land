import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Leaf } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

export const Route = createFileRoute("/admin/login")({
  head: () => ({ meta: [{ title: "Admin Login — The Meadows" }, { name: "robots", content: "noindex,nofollow" }] }),
  component: AdminLogin,
});

function AdminLogin() {
  const navigate = useNavigate();
  const { user, isAdmin, loading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState<"signin" | "forgot" | "update-password">("signin");
  const [resetSent, setResetSent] = useState(false);

  useEffect(() => {
    if (!loading && user && isAdmin && mode !== "update-password") {
      navigate({ to: "/admin" });
    }
  }, [user, isAdmin, loading, navigate, mode]);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") {
        setMode("update-password");
      }
    });
    return () => subscription.unsubscribe();
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success("Signed in");
  }

  async function onForgotPassword(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return toast.error("Enter your email address");

    const redirectTo = import.meta.env.VITE_RESET_PASSWORD_URL || `${window.location.origin}/admin/login`;

    setBusy(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo,
    });
    setBusy(false);

    if (error) return toast.error(error.message);
    setResetSent(true);
    toast.success("Password reset email sent");
  }

  async function onUpdatePassword(e: React.FormEvent) {
    e.preventDefault();
    if (!password.trim()) return toast.error("Enter your new password");
    if (password.length < 6) return toast.error("Password must be at least 6 characters");

    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password: password.trim() });
    setBusy(false);

    if (error) return toast.error(error.message);
    toast.success("Password updated successfully. You can now sign in.");
    setMode("signin");
    setPassword("");
  }

  return (
    <div className="min-h-screen bg-primary flex items-center justify-center p-4">
      <form
        onSubmit={
          mode === "signin"
            ? onSubmit
            : mode === "forgot"
            ? onForgotPassword
            : onUpdatePassword
        }
        className="w-full max-w-md bg-background rounded-2xl p-8 shadow-luxury"
      >
        <div className="flex items-center gap-2 mb-1">
          <span className="w-10 h-10 rounded-full bg-primary flex items-center justify-center"><Leaf className="w-5 h-5 text-gold" /></span>
          <span className="font-display text-xl text-primary">The Meadows Admin</span>
        </div>
        <p className="text-sm text-muted-foreground mt-2 mb-6">
          {mode === "update-password"
            ? "Enter your new password below."
            : mode === "signin"
            ? "Sign in to manage properties and inquiries."
            : "Enter your email and we’ll send a password reset link."}
        </p>
        <div className="grid gap-3">
          {mode !== "update-password" && (
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="px-4 py-3 rounded-md border border-input bg-background" />
          )}

          {mode === "update-password" ? (
            <>
              <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="New Password" className="px-4 py-3 rounded-md border border-input bg-background" />
              <button disabled={busy} className="bg-primary text-primary-foreground py-3 rounded-md font-medium disabled:opacity-60 mt-2">
                {busy ? "Updating…" : "Update Password"}
              </button>
              <button type="button" onClick={() => { setMode("signin"); setPassword(""); }} className="text-sm text-muted-foreground underline text-left">
                Cancel
              </button>
            </>
          ) : mode === "signin" ? (
            <>
              <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="px-4 py-3 rounded-md border border-input bg-background" />
              <button disabled={busy} className="bg-primary text-primary-foreground py-3 rounded-md font-medium disabled:opacity-60 mt-2">
                {busy ? "Signing in…" : "Sign in"}
              </button>
              <button type="button" onClick={() => { setMode("forgot"); setResetSent(false); }} className="text-sm text-primary underline text-left">
                Forgot password?
              </button>
            </>
          ) : (
            <>
              <button disabled={busy} className="bg-primary text-primary-foreground py-3 rounded-md font-medium disabled:opacity-60 mt-2">
                {busy ? "Sending…" : "Send reset link"}
              </button>
              <button type="button" onClick={() => { setMode("signin"); setResetSent(false); setPassword(""); }} className="text-sm text-muted-foreground underline text-left">
                Back to sign in
              </button>
              {resetSent ? <p className="text-sm text-green-600">Check your inbox for the reset email.</p> : null}
            </>
          )}
        </div>
        <p className="text-xs text-muted-foreground mt-6 leading-relaxed">
          Admin access is by invitation only. Public signup is disabled.
        </p>
      </form>
    </div>
  );
}
