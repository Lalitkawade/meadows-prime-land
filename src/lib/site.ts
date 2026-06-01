export const site = {
  name: "The Meadows Real Estate",
  short: "The Meadows",
  tagline: "Premium Open Plots & Investment Opportunities",
  domain: "themeadowsrealestate.in",
  phone: "+91 90000 00000",
  phoneRaw: "+919000000000",
  whatsapp: "919000000000",
  email: "info@themeadowsrealestate.in",
  address: "The Meadows Real Estate, Hyderabad, Telangana, India",
};

export const waLink = (msg?: string) =>
  `https://wa.me/${site.whatsapp}${msg ? `?text=${encodeURIComponent(msg)}` : ""}`;

export const telLink = `tel:${site.phoneRaw}`;
