export const site = {
  name: "The Meadows Real Estate",
  short: "The Meadows",
  tagline: "Divine Deeds — Premium Open Plots & Land Investments",
  domain: "themeadowsrealestate.in",
  phone: "+91 88885 44242",
  phoneRaw: "+918888544242",
  whatsapp: "918888544242",
  email: "themeadowsrealestate01@gmail.com",
  address: "Sompuri, Maharashtra 431105, India",
  mapLink: "https://maps.app.goo.gl/jZSWzaygc4hWUfKq7",
  mapEmbed: "https://www.google.com/maps?q=19.6620991,75.2998414&output=embed",
};

export const waLink = (msg?: string) =>
  `https://wa.me/${site.whatsapp}${msg ? `?text=${encodeURIComponent(msg)}` : ""}`;

export const telLink = `tel:${site.phoneRaw}`;
