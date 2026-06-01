export const site = {
  name: "The Meadows Real Estate",
  short: "The Meadows",
  tagline: "Premium Open Plots & Land Investments",
  domain: "themeadowsrealestate.in",
  phone: "+91 90000 00000",
  phoneRaw: "+919000000000",
  whatsapp: "919000000000",
  email: "info@themeadowsrealestate.in",
  address: "Sompuri, Maharashtra 431105, India",
  rera: "MAHARERA: A00000000000",
  mapLink: "https://maps.app.goo.gl/s6e8XtXrkrrTcmZc7",
  mapEmbed: "https://www.google.com/maps?q=Sompuri,Maharashtra+431105&output=embed",
};

export const waLink = (msg?: string) =>
  `https://wa.me/${site.whatsapp}${msg ? `?text=${encodeURIComponent(msg)}` : ""}`;

export const telLink = `tel:${site.phoneRaw}`;
