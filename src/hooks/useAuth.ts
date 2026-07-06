import { useEffect, useState } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

const configuredAdminEmails = (import.meta.env.VITE_ADMIN_EMAILS || process.env.VITE_ADMIN_EMAILS || process.env.ADMIN_EMAILS || "")
  .split(",")
  .map((email) => email.trim().toLowerCase())
  .filter(Boolean);

export function useAuth() {
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s);
      if (s?.user) {
        setLoading(true);
        setIsAdmin(false);
        // defer admin check to avoid recursion
        setTimeout(() => checkAdmin(s.user), 0);
      } else {
        setIsAdmin(false);
        setLoading(false);
      }
    });

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      if (data.session?.user) checkAdmin(data.session.user);
      else setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  async function checkAdmin(user: User) {
    const normalizedEmail = user.email?.toLowerCase();
    const appRole = typeof user.app_metadata?.role === "string" ? user.app_metadata.role.toLowerCase() : "";
    const metadataRole = typeof user.user_metadata?.role === "string" ? user.user_metadata.role.toLowerCase() : "";
    const isConfiguredAdmin = Boolean(
      (normalizedEmail && configuredAdminEmails.includes(normalizedEmail)) ||
      appRole === "admin" ||
      metadataRole === "admin" ||
      user.app_metadata?.is_admin === true ||
      user.user_metadata?.is_admin === true
    );

    if (isConfiguredAdmin) {
      setIsAdmin(true);
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user.id)
        .eq("role", "admin")
        .maybeSingle();

      if (error) {
        console.warn("[Auth] Admin role check failed, falling back to false.", error.message);
        setIsAdmin(false);
      } else {
        setIsAdmin(!!data);
      }
    } catch (err) {
      console.warn("[Auth] Admin role check threw an error.", err);
      setIsAdmin(false);
    } finally {
      setLoading(false);
    }
  }

  return { session, user: session?.user ?? null, isAdmin, loading };
}
