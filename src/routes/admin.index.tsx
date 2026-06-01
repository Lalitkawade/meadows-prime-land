import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Building2, CheckCircle2, XCircle, Inbox } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin/")({
  component: Dashboard,
});

function Dashboard() {
  const { data } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      const [{ count: total }, { count: avail }, { count: sold }, { count: inq }] = await Promise.all([
        supabase.from("properties").select("*", { count: "exact", head: true }),
        supabase.from("properties").select("*", { count: "exact", head: true }).eq("status", "available"),
        supabase.from("properties").select("*", { count: "exact", head: true }).eq("status", "sold"),
        supabase.from("inquiries").select("*", { count: "exact", head: true }),
      ]);
      return { total: total ?? 0, avail: avail ?? 0, sold: sold ?? 0, inq: inq ?? 0 };
    },
  });

  const stats = [
    { label: "Total Properties", value: data?.total ?? 0, icon: Building2 },
    { label: "Available", value: data?.avail ?? 0, icon: CheckCircle2 },
    { label: "Sold", value: data?.sold ?? 0, icon: XCircle },
    { label: "Inquiries", value: data?.inq ?? 0, icon: Inbox },
  ];

  return (
    <div>
      <h1 className="font-display text-4xl text-primary mb-2">Dashboard</h1>
      <p className="text-muted-foreground mb-8">Overview of your listings and leads.</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-card rounded-2xl p-6 border border-border">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs uppercase tracking-wider text-muted-foreground">{s.label}</span>
              <s.icon className="w-5 h-5 text-gold" />
            </div>
            <div className="font-display text-4xl text-primary">{s.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
