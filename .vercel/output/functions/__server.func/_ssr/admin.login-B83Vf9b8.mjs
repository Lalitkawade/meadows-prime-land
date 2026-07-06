import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as useNavigate } from "../_libs/tanstack__react-router.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import { s as supabase } from "./client-J2hmDGqV.mjs";
import { u as useAuth } from "./useAuth-DdVB5-jg.mjs";
import { L as Leaf } from "../_libs/lucide-react.mjs";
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
function AdminLogin() {
  const navigate = useNavigate();
  const {
    user,
    isAdmin,
    loading
  } = useAuth();
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [busy, setBusy] = reactExports.useState(false);
  const [mode, setMode] = reactExports.useState("signin");
  const [resetSent, setResetSent] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (!loading && user && isAdmin) navigate({
      to: "/admin"
    });
  }, [user, isAdmin, loading, navigate]);
  async function onSubmit(e) {
    e.preventDefault();
    setBusy(true);
    const {
      data,
      error
    } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    setBusy(false);
    if (error) return toast.error(error.message);
    if (data.session) {
      toast.success("Signed in");
      navigate({
        to: "/admin"
      });
    }
  }
  async function onForgotPassword(e) {
    e.preventDefault();
    if (!email.trim()) return toast.error("Enter your email address");
    setBusy(true);
    const {
      error
    } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/admin/login`
    });
    setBusy(false);
    if (error) return toast.error(error.message);
    setResetSent(true);
    toast.success("Password reset email sent");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-primary flex items-center justify-center p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: mode === "signin" ? onSubmit : onForgotPassword, className: "w-full max-w-md bg-background rounded-2xl p-8 shadow-luxury", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-10 h-10 rounded-full bg-primary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { className: "w-5 h-5 text-gold" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-xl text-primary", children: "The Meadows Admin" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-2 mb-6", children: mode === "signin" ? "Sign in to manage properties and inquiries." : "Enter your email and we’ll send a password reset link." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "email", required: true, value: email, onChange: (e) => setEmail(e.target.value), placeholder: "Email", className: "px-4 py-3 rounded-md border border-input bg-background" }),
      mode === "signin" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("input", { type: "password", required: true, value: password, onChange: (e) => setPassword(e.target.value), placeholder: "Password", className: "px-4 py-3 rounded-md border border-input bg-background" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { disabled: busy, className: "bg-primary text-primary-foreground py-3 rounded-md font-medium disabled:opacity-60 mt-2", children: busy ? "Signing in…" : "Sign in" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
          setMode("forgot");
          setResetSent(false);
        }, className: "text-sm text-primary underline text-left", children: "Forgot password?" })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { disabled: busy, className: "bg-primary text-primary-foreground py-3 rounded-md font-medium disabled:opacity-60 mt-2", children: busy ? "Sending…" : "Send reset link" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => {
          setMode("signin");
          setResetSent(false);
          setPassword("");
        }, className: "text-sm text-muted-foreground underline text-left", children: "Back to sign in" }),
        resetSent ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-green-600", children: "Check your inbox for the reset email." }) : null
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-6 leading-relaxed", children: "Admin access is by invitation only. Public signup is disabled." })
  ] }) });
}
export {
  AdminLogin as component
};
