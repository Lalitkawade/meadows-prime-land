import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as useNavigate, e as useLocation, O as Outlet, L as Link } from "../_libs/tanstack__react-router.mjs";
import { u as useAuth } from "./useAuth-DdVB5-jg.mjs";
import { s as supabase } from "./client-J2hmDGqV.mjs";
import { L as Leaf, i as LayoutDashboard, B as Building2, j as Inbox, k as LogOut } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
function AdminLayout() {
  const {
    user,
    isAdmin,
    loading
  } = useAuth();
  const navigate = useNavigate();
  const loc = useLocation();
  const isLogin = loc.pathname === "/admin/login";
  reactExports.useEffect(() => {
    if (loading) return;
    if (!user && !isLogin) navigate({
      to: "/admin/login"
    });
    else if (user && !isAdmin && !isLogin) {
      supabase.auth.signOut();
      navigate({
        to: "/admin/login"
      });
    }
  }, [user, isAdmin, loading, isLogin, navigate]);
  if (isLogin) return /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {});
  if (loading) return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen flex items-center justify-center text-muted-foreground", children: "Loading…" });
  if (!user || !isAdmin) return null;
  const nav = [{
    to: "/admin",
    label: "Dashboard",
    icon: LayoutDashboard,
    exact: true
  }, {
    to: "/admin/properties",
    label: "Properties",
    icon: Building2
  }, {
    to: "/admin/inquiries",
    label: "Inquiries",
    icon: Inbox
  }];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen flex flex-col lg:flex-row bg-secondary", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "lg:w-64 bg-primary text-primary-foreground lg:min-h-screen p-6 flex flex-col", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-2.5 mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-10 h-10 rounded-full bg-gold flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { className: "w-5 h-5 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-lg", children: "The Meadows" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "flex lg:flex-col gap-1 flex-1", children: nav.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: n.to, activeOptions: {
        exact: n.exact
      }, activeProps: {
        className: "bg-primary-foreground/15 text-gold"
      }, className: "flex items-center gap-3 px-4 py-2.5 rounded-md text-sm hover:bg-primary-foreground/10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(n.icon, { className: "w-4 h-4" }),
        " ",
        n.label
      ] }, n.to)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: async () => {
        await supabase.auth.signOut();
        navigate({
          to: "/admin/login"
        });
      }, className: "hidden lg:flex items-center gap-3 px-4 py-2.5 rounded-md text-sm hover:bg-primary-foreground/10 mt-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "w-4 h-4" }),
        " Sign out"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1 p-6 lg:p-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) })
  ] });
}
export {
  AdminLayout as component
};
