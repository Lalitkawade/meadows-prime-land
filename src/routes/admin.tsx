import { createFileRoute, Outlet, Link, useNavigate, useLocation } from "@tanstack/react-router";
import { LayoutDashboard, Building2, Inbox, LogOut, Leaf } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useEffect } from "react";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — The Meadows" }, { name: "robots", content: "noindex,nofollow" }] }),
  component: AdminLayout,
});

function AdminLayout() {
  const { user, isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const loc = useLocation();
  const isLogin = loc.pathname === "/admin/login";

  useEffect(() => {
    if (loading) return;
    if (!user && !isLogin) navigate({ to: "/admin/login" });
    else if (user && !isAdmin && !isLogin) {
      supabase.auth.signOut();
      navigate({ to: "/admin/login" });
    }
  }, [user, isAdmin, loading, isLogin, navigate]);

  if (isLogin) return <Outlet />;
  if (loading) return <div className="min-h-screen flex items-center justify-center text-muted-foreground">Loading…</div>;
  if (!user || !isAdmin) return null;

  const nav = [
    { to: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
    { to: "/admin/properties", label: "Properties", icon: Building2 },
    { to: "/admin/inquiries", label: "Inquiries", icon: Inbox },
  ];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-secondary">
      <aside className="lg:w-64 bg-primary text-primary-foreground lg:min-h-screen p-6 flex flex-col">
        <Link to="/" className="flex items-center gap-2.5 mb-10">
          <span className="w-10 h-10 rounded-full bg-gold flex items-center justify-center"><Leaf className="w-5 h-5 text-primary" /></span>
          <span className="font-display text-lg">The Meadows</span>
        </Link>
        <nav className="flex lg:flex-col gap-1 flex-1">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: n.exact }} activeProps={{ className: "bg-primary-foreground/15 text-gold" }}
              className="flex items-center gap-3 px-4 py-2.5 rounded-md text-sm hover:bg-primary-foreground/10">
              <n.icon className="w-4 h-4" /> {n.label}
            </Link>
          ))}
        </nav>
        <button onClick={async () => { await supabase.auth.signOut(); navigate({ to: "/admin/login" }); }}
          className="hidden lg:flex items-center gap-3 px-4 py-2.5 rounded-md text-sm hover:bg-primary-foreground/10 mt-4">
          <LogOut className="w-4 h-4" /> Sign out
        </button>
      </aside>
      <main className="flex-1 p-6 lg:p-10"><Outlet /></main>
    </div>
  );
}
