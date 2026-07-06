import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as supabase } from "./client-J2hmDGqV.mjs";
import { B as Building2, s as CircleCheck, t as CircleX, j as Inbox } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/supabase__supabase-js.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "tslib";
import "../_libs/supabase__functions-js.mjs";
function Dashboard() {
  const {
    data
  } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      const [{
        count: total
      }, {
        count: avail
      }, {
        count: sold
      }, {
        count: inq
      }] = await Promise.all([supabase.from("properties").select("*", {
        count: "exact",
        head: true
      }), supabase.from("properties").select("*", {
        count: "exact",
        head: true
      }).eq("status", "available"), supabase.from("properties").select("*", {
        count: "exact",
        head: true
      }).eq("status", "sold"), supabase.from("inquiries").select("*", {
        count: "exact",
        head: true
      })]);
      return {
        total: total ?? 0,
        avail: avail ?? 0,
        sold: sold ?? 0,
        inq: inq ?? 0
      };
    }
  });
  const stats = [{
    label: "Total Properties",
    value: data?.total ?? 0,
    icon: Building2
  }, {
    label: "Available",
    value: data?.avail ?? 0,
    icon: CircleCheck
  }, {
    label: "Sold",
    value: data?.sold ?? 0,
    icon: CircleX
  }, {
    label: "Inquiries",
    value: data?.inq ?? 0,
    icon: Inbox
  }];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl text-primary mb-2", children: "Dashboard" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8", children: "Overview of your listings and leads." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4", children: stats.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl p-6 border border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs uppercase tracking-wider text-muted-foreground", children: s.label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(s.icon, { className: "w-5 h-5 text-gold" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-4xl text-primary", children: s.value })
    ] }, s.label)) })
  ] });
}
export {
  Dashboard as component
};
