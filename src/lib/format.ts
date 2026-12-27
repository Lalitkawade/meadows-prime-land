export function formatPrice(n: number | string | null | undefined): string {
  if (n == null || n === "") return "Price on request";
  const num = typeof n === "string" ? Number(n) : n;
  if (!isFinite(num) || num <= 0) return "Price on request";
  if (num >= 10000000) return `₹${(num / 10000000).toFixed(2)} Cr`;
  if (num >= 100000) return `₹${(num / 100000).toFixed(2)} L`;
  return `₹${num.toLocaleString("en-IN")}`;
}

export function getPriceSubLabel(propertyType?: string | null): string {
  const t = (propertyType || "").toLowerCase();
  if (t.includes("agri")) return "per Acre · Negotiable";
  return "Negotiable";
}

export function getYoutubeEmbedUrl(url?: string | null): string | null {
  if (!url) return null;
  try {
    const u = new URL(url.trim());
    if (u.hostname.includes("youtu.be")) {
      const id = u.pathname.replace("/", "").trim();
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (u.hostname.includes("youtube.com")) {
      const v = u.searchParams.get("v");
      if (v) return `https://www.youtube.com/embed/${v}`;
      if (u.pathname.includes("/embed/")) return url.trim();
      if (u.pathname.includes("/shorts/")) {
        const id = u.pathname.split("/shorts/")[1]?.split("/")[0];
        return id ? `https://www.youtube.com/embed/${id}` : null;
      }
    }
  } catch {
    return null;
  }
  return null;
}

export function extractIframeSrc(raw?: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  const match = trimmed.match(/src=["']([^"']+)["']/i);
  const candidate = match ? match[1] : trimmed;
  try {
    const u = new URL(candidate);
    if (u.protocol === "https:" || u.protocol === "http:") return u.toString();
  } catch {
    return null;
  }
  return null;
}

export function slugify(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}
