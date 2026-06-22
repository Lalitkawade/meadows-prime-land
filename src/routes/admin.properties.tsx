import { createFileRoute, Link, Outlet, useLocation } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { formatPrice } from "@/lib/format";

export const Route = createFileRoute("/admin/properties")({
  component: AdminProperties,
});

function AdminProperties() {
  const location = useLocation();
  const isListPage = location.pathname === "/admin/properties";

  if (!isListPage) return <Outlet />;

  return <AdminPropertiesList />;
}

function AdminPropertiesList() {
  const qc = useQueryClient();

  const { data: properties = [] } = useQuery({
    queryKey: ["admin-properties"],
    queryFn: async () => {
      const { data } = await supabase.from("properties").select("id,title,location,price,status,description").order("created_at", { ascending: false });
      return data ?? [];
    },
  });

  const del = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("properties").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => { toast.success("Property deleted"); qc.invalidateQueries({ queryKey: ["admin-properties"] }); },
    onError: (e: Error) => toast.error(e.message),
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-4xl text-primary">Properties</h1>
          <p className="text-muted-foreground mt-1">Manage your land listings.</p>
        </div>
        <Link to="/admin/properties/new" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-md font-medium">
          <Plus className="w-4 h-4" /> Add Property
        </Link>
      </div>

      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-secondary text-left">
            <tr>
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Location</th>
              <th className="px-4 py-3 font-medium">Description</th>
              <th className="px-4 py-3 font-medium">Deal Final Offer</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {properties.length === 0 ? (
              <tr><td colSpan={6} className="px-4 py-12 text-center text-muted-foreground">No properties yet. Click "Add Property" to start.</td></tr>
            ) : properties.map((p) => (
              <tr key={p.id} className="border-t border-border">
                <td className="px-4 py-3 font-medium">{p.title}</td>
                <td className="px-4 py-3 text-muted-foreground">{p.location}</td>
                <td className="px-4 py-3 text-muted-foreground max-w-xs"><span className="line-clamp-2 text-xs">{p.description || "—"}</span></td>
                <td className="px-4 py-3">{formatPrice(p.price)} <span className="text-[10px] text-muted-foreground">(Neg.)</span></td>
                <td className="px-4 py-3"><span className="text-xs px-2 py-1 rounded-full bg-secondary capitalize">{p.status}</span></td>
                <td className="px-4 py-3 text-right">
                  <div className="inline-flex gap-1">
                    <Link to="/admin/properties/$id/edit" params={{ id: p.id }} className="p-2 hover:bg-secondary rounded-md"><Pencil className="w-4 h-4" /></Link>
                    <button onClick={() => { if (confirm(`Delete ${p.title}?`)) del.mutate(p.id); }} className="p-2 hover:bg-destructive/10 text-destructive rounded-md"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
