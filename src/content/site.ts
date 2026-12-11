// Site-wide facts for the German site. Only facts Emir supplied are filled in; everything still missing is a
// visible [PLACEHOLDER] so it cannot go live unnoticed. Search for "[PLACEHOLDER]" to find them all.

export const PLACEHOLDER = "[PLACEHOLDER]";

/** Search engines may index the site only when SITE_LIVE=1 is set at build time (the real domain). */
export const isLive = process.env.SITE_LIVE === "1";

// Public address, set with SITE_URL at build time (the Dockerfile passes https://ducapumpe.de).
if (isLive && !process.env.SITE_URL) {
  throw new Error("SITE_LIVE=1 needs SITE_URL (the real domain, e.g. https://ducapumpe.de).");
}

export const site = {
  name: "DUCA Deutschland",
  url: (process.env.SITE_URL || "https://ducapumpe.de").replace(/\/+$/, ""),
  description:
    "DUCA Pumpen in Deutschland: ERP-Umwälzpumpen, Druckerhöhungspumpen, Warmwasser-Zirkulationspumpen und Kondensatpumpen. Entwickelt und hergestellt in der Türkei.",
};

/** The person to talk to in Germany (from Emir, 11 December 2026). */
export const contact = {
  person: "Mehmet Yılmaz",
  role: "Länderdirektor Deutschland",
  phone: "+49 175 897 53 69",
  phoneHref: "tel:+491758975369",
  email: "verkauf@ducapumpe.de",
};

/**
 * Impressum facts (§ 5 DDG). For now the provider is the Turkish company behind DUCA (Emir, 11 December 2026),
 * as published on ducapump.com (contact page and KVKK notice). Replace with the German company once it exists.
 */
export const provider = {
  company: "Worimex İklimlendirme Sistemleri San. ve Tic. A.Ş.", // Full trade name (Emir, 11 December 2026)
  street: "Osmangazi Mah. 3121. Sokak No: 5/2",
  city: "34518 Esenyurt / İstanbul",
  country: "Türkei",
  representative: PLACEHOLDER, // Vertretungsberechtigte Person(en), z. B. Yönetim Kurulu Başkanı / Müdür
  register: "Handelsregister Istanbul (İstanbul Ticaret Sicil Müdürlüğü), Registernummer 160666-5",
  mersis: "0814079650500001", // Turkish central registry number (MERSIS)
  // A German USt-IdNr. is shown only once the company has one; leave null until then.
  vatId: null as string | null,
  phone: "+90 212 830 66 61",
  phoneHref: "tel:+902128306661",
  email: "info@ducapump.com",
};

export const social = [
  { label: "Facebook", href: "https://www.facebook.com/ducapumps" },
  { label: "Instagram", href: "https://www.instagram.com/ducapump/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/ducapump/" },
] as const;

export const FACTORY_VIDEO_ID = "PiiIf4-W0d0";

export const productRangePdf = {
  href: "/docs/duca-commercial-product-range-2026.pdf",
  label: "DUCA Produktkatalog 2026 (PDF, Englisch)",
};

export const infoLinks = [
  { href: "/ueber-uns", label: "Über DUCA" },
  { href: "/kontakt", label: "Kontakt" },
];

export const policyLinks = [
  { href: "/impressum", label: "Impressum" },
  { href: "/datenschutz", label: "Datenschutz" },
];

/** German number format for figures stored with a decimal point ("4.5" -> "4,5"). */
export const de = (v: string) => v.replace(/(\d)\.(\d)/g, "$1,$2");
