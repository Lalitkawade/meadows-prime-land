import { r as reactExports } from "../_libs/react.mjs";
import { s as supabase } from "./client-J2hmDGqV.mjs";
const configuredAdminEmails = "themeadowsrealestate@gmail.com".split(",").map((email) => email.trim().toLowerCase()).filter(Boolean);
function useAuth() {
  const [session, setSession] = reactExports.useState(null);
  const [isAdmin, setIsAdmin] = reactExports.useState(false);
  const [loading, setLoading] = reactExports.useState(true);
  reactExports.useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s);
      if (s?.user) {
        setLoading(true);
        setIsAdmin(false);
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
  async function checkAdmin(user) {
    const normalizedEmail = user.email?.toLowerCase();
    const appRole = typeof user.app_metadata?.role === "string" ? user.app_metadata.role.toLowerCase() : "";
    const metadataRole = typeof user.user_metadata?.role === "string" ? user.user_metadata.role.toLowerCase() : "";
    const isConfiguredAdmin = Boolean(
      normalizedEmail && configuredAdminEmails.includes(normalizedEmail) || appRole === "admin" || metadataRole === "admin" || user.app_metadata?.is_admin === true || user.user_metadata?.is_admin === true
    );
    if (isConfiguredAdmin) {
      setIsAdmin(true);
      setLoading(false);
      return;
    }
    try {
      const { data, error } = await supabase.from("user_roles").select("role").eq("user_id", user.id).eq("role", "admin").maybeSingle();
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
export {
  useAuth as u
};
