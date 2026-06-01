import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Trash2, Phone, Mail, MessageCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin/inquiries")({
  component: AdminInquiries,
});

function AdminInquiries() {
  const qc = useQueryClient();
  const { data: inquiries = [] } = useQuery({
    queryKey: ["admin-inquiries"],
    queryFn: async () => {
      const { data } = await supabase.from("inquiries").select("*, properties(title, slug)").order("created_at", { ascending: false });
      return data ?? [];
    },
  });

  const del = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("inquiries").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => { toast.success("Deleted"); qc.invalidateQueries({ queryKey: ["admin-inquiries"] }); },
  });

  return (
    <div>
      <h1 className="font-display text-4xl text-primary mb-2">Inquiries</h1>
      <p className="text-muted-foreground mb-8">Leads from your property pages and contact form.</p>
      <div className="grid gap-4">
        {inquiries.length === 0 ? (
          <div className="bg-card rounded-2xl border border-border p-12 text-center text-muted-foreground">No inquiries yet.</div>
        ) : inquiries.map((q: any) => (
          <div key={q.id} className="bg-card rounded-2xl border border-border p-5">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 flex-wrap">
                  <h3 className="font-display text-lg text-primary">{q.name}</h3>
                  {q.properties && <span className="text-xs bg-secondary px-2 py-1 rounded-full">{q.properties.title}</span>}
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-sm text-muted-foreground">
                  <a href={`tel:${q.phone}`} className="inline-flex items-center gap-1 hover:text-primary"><Phone className="w-3.5 h-3.5" />{q.phone}</a>
                  <a href={`https://wa.me/${q.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener" className="inline-flex items-center gap-1 hover:text-primary"><MessageCircle className="w-3.5 h-3.5" />WhatsApp</a>
                  {q.email && <a href={`mailto:${q.email}`} className="inline-flex items-center gap-1 hover:text-primary"><Mail className="w-3.5 h-3.5" />{q.email}</a>}
                </div>
                {q.message && <p className="text-sm mt-3 text-foreground/80">{q.message}</p>}
                <div className="text-xs text-muted-foreground mt-3">{new Date(q.created_at).toLocaleString()}</div>
              </div>
              <button onClick={() => { if (confirm("Delete?")) del.mutate(q.id); }} className="p-2 text-destructive hover:bg-destructive/10 rounded-md"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
