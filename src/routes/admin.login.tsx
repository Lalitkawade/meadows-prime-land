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

  useEffect(() => {
    if (!loading && user && isAdmin) navigate({ to: "/admin" });
  }, [user, isAdmin, loading, navigate]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success("Signed in");
  }

  return (
    <div className="min-h-screen bg-primary flex items-center justify-center p-4">
      <form onSubmit={onSubmit} className="w-full max-w-md bg-background rounded-2xl p-8 shadow-luxury">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-10 h-10 rounded-full bg-primary flex items-center justify-center"><Leaf className="w-5 h-5 text-gold" /></span>
          <span className="font-display text-xl text-primary">The Meadows Admin</span>
        </div>
        <p className="text-sm text-muted-foreground mt-2 mb-6">Sign in to manage properties and inquiries.</p>
        <div className="grid gap-3">
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="px-4 py-3 rounded-md border border-input bg-background" />
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="px-4 py-3 rounded-md border border-input bg-background" />
          <button disabled={busy} className="bg-primary text-primary-foreground py-3 rounded-md font-medium disabled:opacity-60 mt-2">
            {busy ? "Signing in…" : "Sign in"}
          </button>
        </div>
        <p className="text-xs text-muted-foreground mt-6 leading-relaxed">
          Admin access is by invitation only. Public signup is disabled.
        </p>
      </form>
    </div>
  );
}
