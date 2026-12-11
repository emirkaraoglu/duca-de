// Product data for the German site: the same range as the UK site (Emir, 11 December 2026).
// Source: ducapump.com/en product pages and the DUCA technical data sheets in /public/docs, translated into German
// (ducapump.com has no German pages). Where the two sources disagree, the data sheet wins.
// Stat values keep a decimal point ("4.5") for the count-up animation; show them with de() from site.ts.

export type FamilySlug = "erp-circulator" | "home-booster" | "zirkulation" | "drainage";

export type Family = {
  slug: FamilySlug;
  name: string;
  /** Short line under the name in menus and cards. */
  tagline: string;
  intro: string;
  image?: string;
};

export type Stat = { label: string; value: string; unit: string };
export type Spec = { label: string; value: string };

export type Product = {
  slug: string;
  name: string;
  /** Full descriptive name used in titles and metadata. */
  fullName: string;
  family: FamilySlug;
  description: string;
  stats: [Stat, Stat];
  specs: Spec[];
  features?: string[];
  images: string[];
  drawing?: string;
  performance?: string;
  /** English data sheet; not every product has one yet. */
  datasheet?: string;
};

export const families: Family[] = [
  {
    slug: "erp-circulator",
    name: "ERP Circulator",
    tagline: "Umwälzpumpen",
    intro:
      "ErP-konforme Umwälzpumpen mit Permanentmagnetmotor für Heizung, Trinkwarmwasser, Fußbodenheizung und Solaranlagen, von kompakten Nassläuferpumpen bis zur COSMO XL.",
    image: "/products/cosmo-plus/1.webp",
  },
  {
    slug: "home-booster",
    name: "Home Booster",
    tagline: "Druckerhöhungspumpen",
    intro:
      "Druckerhöhung für Warm- und Kaltwasser im Haushalt, mit eingebautem Rückschlagventil und leiser, drehzahlgeregelter Steuerung.",
    image: "/products/force-master/1.webp",
  },
  {
    slug: "zirkulation",
    name: "Zirkulation",
    tagline: "Warmwasser-Zirkulationspumpen",
    intro: "Kompakte Pumpen, die das Warmwasser in der Leitung in Bewegung halten, damit es ohne Wartezeit aus dem Hahn kommt.",
    image: "/products/heat-master-l/1.webp",
  },
  {
    slug: "drainage",
    name: "Drainage",
    tagline: "Kondensatpumpen",
    intro:
      "Kondensatpumpen für Klima-, Kälte- und Entfeuchtungsgeräte sowie Brennwertkessel, wenn das Wasser nicht im freien Gefälle abfließen kann.",
    image: "/products/drx300/1.webp",
  },
];

const ds = (slug: string) => `/docs/duca-${slug}-datasheet.pdf`;
const img = (slug: string, n: number) => Array.from({ length: n }, (_, i) => `/products/${slug}/${i + 1}.webp`);

const FLOW = "Max. Fördermenge";
const HEAD = "Max. Förderhöhe";

const WET_ROTOR_DHW =
  "Für Trinkwarmwassersysteme, Fußbodenheizungen mit Mischkreis, die Warmwasserzirkulation bei Luft-Wasser-Wärmepumpen und Solaranlagen sowie für Druckerhöhungskreise für Warm- und Kaltwasser im Haushalt.";

export const products: Product[] = [
  {
    slug: "tre3m-vd",
    name: "TRE3M VD",
    fullName: "DUCA TRE3M VD Umwälzpumpe",
    family: "erp-circulator",
    description: WET_ROTOR_DHW,
    stats: [
      { label: FLOW, value: "3.5", unit: "m³/h" },
      { label: HEAD, value: "8", unit: "m" },
    ],
    specs: [
      { label: HEAD, value: "8 m" },
      { label: FLOW, value: "3,5 m³/h" },
      { label: "Schutzart", value: "IP44" },
      { label: "Umgebungstemperatur", value: "0–40 °C" },
      { label: "Max. Systemdruck", value: "10 bar" },
      { label: "Netzanschluss", value: "220–240 V, 50–60 Hz" },
      { label: "Medientemperatur", value: "2–95 °C" },
    ],
    images: img("tre3m-vd", 5),
    performance: "/products/tre3m-vd/performance.webp",
    datasheet: ds("tre3m-vd"),
  },
  {
    slug: "tre3l",
    name: "TRE3L",
    fullName: "DUCA TRE3L Umwälzpumpe",
    family: "erp-circulator",
    description: WET_ROTOR_DHW,
    stats: [
      { label: FLOW, value: "4.5", unit: "m³/h" },
      { label: HEAD, value: "9", unit: "m" },
    ],
    specs: [
      { label: HEAD, value: "9 m" },
      { label: FLOW, value: "4,5 m³/h" },
      { label: "Schutzart", value: "IP44" },
      { label: "Umgebungstemperatur", value: "0–40 °C" },
      { label: "Max. Systemdruck", value: "10 bar" },
      { label: "Netzanschluss", value: "220–240 V, 50–60 Hz" },
      { label: "Medientemperatur", value: "2–95 °C" },
    ],
    images: img("tre3l", 5),
    performance: "/products/tre3l/performance.webp",
    datasheet: ds("tre3l"),
  },
  {
    slug: "cosmo",
    name: "COSMO",
    fullName: "DUCA COSMO drehzahlgeregelte Umwälzpumpe",
    family: "erp-circulator",
    description:
      "Umwälzpumpe mit eingebautem Frequenzumrichter für Fußbodenheizungen, Trinkwarmwasserzirkulation, solare Warmwassersysteme und die Druckerhöhung von Warm- und Kaltwasser.",
    stats: [
      { label: FLOW, value: "10", unit: "m³/h" },
      { label: HEAD, value: "12", unit: "m" },
    ],
    specs: [
      { label: HEAD, value: "12 m" },
      { label: FLOW, value: "10 m³/h" },
      { label: "Medientemperatur", value: "2–95 °C" },
      { label: "Netzanschluss", value: "220–240 V, 50 oder 60 Hz" },
      { label: "Max. Umgebungstemperatur", value: "40 °C" },
      { label: "Max. Systemdruck", value: "10 bar" },
      { label: "Schutzart", value: "IP42" },
    ],
    features: [
      "EEI ≤ 0,23",
      "Permanentmagnetmotor mit intelligenter Frequenzregelung",
      "Kompakte Bauform, einfache Montage",
      "Proportionaldruck, Konstantdruck und konstante Drehzahl",
      "AUTO-Adapt und Nachtabsenkung",
    ],
    images: img("cosmo", 2),
    drawing: "/products/cosmo/drawing.webp",
    performance: "/products/cosmo/performance.webp",
    datasheet: ds("cosmo"),
  },
  {
    slug: "cosmo-plus",
    name: "COSMO+",
    fullName: "DUCA COSMO+ drehzahlgeregelte Umwälzpumpe",
    family: "erp-circulator",
    description:
      "Die neue Generation der COSMO, mit Frequenzumrichter und Regelbox im Pumpenkopf. Für Fußbodenheizungen, Trinkwarmwasserzirkulation, solare Warmwassersysteme und die Druckerhöhung von Warm- und Kaltwasser.",
    stats: [
      { label: FLOW, value: "12", unit: "m³/h" },
      { label: HEAD, value: "12", unit: "m" },
    ],
    specs: [
      { label: HEAD, value: "12 m" },
      { label: FLOW, value: "12 m³/h" },
      { label: "Schutzart", value: "IP44" },
      { label: "Max. Umgebungstemperatur", value: "40 °C" },
      { label: "Max. Systemdruck", value: "10 bar" },
      { label: "Netzanschluss", value: "220–240 V, 50 Hz" },
      { label: "Medientemperatur", value: "2–95 °C" },
    ],
    features: [
      "Energieeffizienzklasse A, EEI ≤ 0,21",
      "Permanentmagnetmotor im Aluminium-Druckgussgehäuse, mit intelligenter Frequenzregelung",
      "Kompakte Bauform, Regelbox im Pumpenkopf integriert",
      "Proportionaldruck, Konstantdruck und konstante Drehzahl",
      "Geräuscharmer Betrieb",
    ],
    images: img("cosmo-plus", 5),
    performance: "/products/cosmo-plus/performance.webp",
    datasheet: ds("cosmo-plus"),
  },
  {
    slug: "cosmo-xl",
    name: "COSMO XL",
    fullName: "DUCA COSMO XL drehzahlgeregelte Umwälzpumpe",
    family: "erp-circulator",
    description:
      "Die COSMO XL bietet mehr Förderhöhe für größere Heiz- und Warmwasserkreise, mit im Pumpenkopf integrierter Regelbox.",
    stats: [
      { label: FLOW, value: "9.5", unit: "m³/h" },
      { label: HEAD, value: "15", unit: "m" },
    ],
    specs: [
      { label: HEAD, value: "15 m" },
      { label: FLOW, value: "9,5 m³/h" },
      { label: "Schutzart", value: "IP44" },
      { label: "Max. Systemdruck", value: "10 bar" },
      { label: "Netzanschluss", value: "220–240 V, 50 Hz" },
      { label: "Medientemperatur", value: "2–95 °C" },
      { label: "Max. Umgebungstemperatur", value: "40 °C" },
    ],
    features: [
      "Energieeffizienzklasse A",
      "Permanentmagnetmotor im Aluminium-Druckgussgehäuse, mit intelligenter Frequenzregelung",
      "Kompakte Bauform, Regelbox im Pumpenkopf integriert",
      "Proportionaldruck, Konstantdruck und konstante Drehzahl",
      "Geräuscharmer Betrieb",
    ],
    images: img("cosmo-xl", 3),
    performance: "/products/cosmo-xl/performance.webp",
    datasheet: ds("cosmo-xl"),
  },
  {
    slug: "force-master",
    name: "Force Master",
    fullName: "DUCA Force Master Druckerhöhungspumpe",
    family: "home-booster",
    description:
      "Für Warmwasser im Haushalt, Fußbodenheizung, Solar- und Wärmepumpen-Warmwasserkreise. Die Force Master erhöht den Druck von Warm- und Kaltwasser für einen gleichmäßigen Durchfluss im ganzen Haus.",
    stats: [
      { label: FLOW, value: "5.5", unit: "m³/h" },
      { label: HEAD, value: "45", unit: "m" },
    ],
    specs: [
      { label: HEAD, value: "45 m" },
      { label: FLOW, value: "5,5 m³/h" },
      { label: "Anschluss", value: "G1" },
      { label: "Medientemperatur", value: "0–50 °C" },
      { label: "Netzanschluss", value: "230 V AC, 50 Hz" },
      { label: "Max. Umgebungstemperatur", value: "40 °C" },
      { label: "Max. Systemdruck", value: "10 bar" },
      { label: "Schutzart", value: "IP44" },
    ],
    features: [
      "Permanentmagnet-Synchronmotor",
      "Leiser Betrieb unter 58 dB",
      "Energiesparende Frequenzregelung",
      "Standby-Verbrauch höchstens 10 W",
      "Eingebautes Rückschlagventil",
    ],
    images: img("force-master", 5),
    datasheet: ds("force-master"),
  },
  {
    slug: "heat-master",
    name: "Heat Master",
    fullName: "DUCA Heat Master Warmwasser-Zirkulationspumpe",
    family: "zirkulation",
    description:
      "Kompakte, frequenzgeregelte Pumpe für Warmwasser-Zirkulationsleitungen. Der Spaltrohrmotor kommt ohne Gleitringdichtung aus; wassergeschmierte Keramiklager machen ihn leise und dicht.",
    stats: [
      { label: FLOW, value: "0.5", unit: "m³/h" },
      { label: HEAD, value: "1.7", unit: "m" },
    ],
    specs: [
      { label: HEAD, value: "1,7 m" },
      { label: FLOW, value: "0,5 m³/h" },
      { label: "Anschluss", value: "G1/2" },
      { label: "Medientemperatur", value: "2–75 °C" },
      { label: "Netzanschluss", value: "230 V (−10 % bis +6 %), 50/60 Hz" },
      { label: "Umgebungstemperatur", value: "−20 bis +40 °C" },
      { label: "Max. Systemdruck", value: "10 bar" },
      { label: "Schutzart", value: "IPX4" },
    ],
    features: [
      "Leise und dicht",
      "Pumpengehäuse aus Messing, korrosionsbeständig und langlebig",
      "Kompakter Aufbau, einfache Montage",
      "Einfache Bedienung über Drehknopf",
      "Geringer Stromverbrauch",
    ],
    images: img("heat-master", 1),
    datasheet: ds("heat-master"),
  },
  {
    slug: "heat-master-l",
    name: "Heat Master L",
    fullName: "DUCA Heat Master L intelligente Warmwasser-Zirkulationspumpe",
    family: "zirkulation",
    description:
      "Warmes Wasser, sobald der Hahn aufgeht. Die Heat Master L hält die Warmwasserleitung mit intelligenter Temperaturregelung warm und startet per Berührung, Fernbedienung oder Wasserfluss.",
    stats: [
      { label: FLOW, value: "1.6", unit: "m³/h" },
      { label: HEAD, value: "12", unit: "m" },
    ],
    specs: [
      { label: HEAD, value: "12 m" },
      { label: FLOW, value: "1,6 m³/h" },
      { label: "Anschluss", value: "G1/2" },
      { label: "Medientemperatur", value: "2–70 °C" },
      { label: "Netzanschluss", value: "230 V (−10 % bis +6 %), 50/60 Hz" },
      { label: "Umgebungstemperatur", value: "−20 bis +40 °C" },
      { label: "Max. Systemdruck", value: "10 bar" },
      { label: "Schutzart", value: "IP21" },
    ],
    features: [
      "Sofort warmes Wasser, ohne kaltes Vorlaufwasser",
      "Intelligente, energiesparende Konstanttemperaturregelung",
      "Start per Berührung, Fernbedienung oder Wasserfluss",
      "Für Gas-, Elektro-, Solar- und Wärmepumpen-Warmwasserbereiter sowie Wandkessel",
      "Für Leitungslängen von 30–150 m bei mindestens 6 l/min",
      "Einbau mit oder ohne separate Zirkulationsleitung",
    ],
    images: img("heat-master-l", 1),
    datasheet: ds("heat-master-l"),
  },
  {
    slug: "drx20",
    name: "DRX20",
    fullName: "DUCA DRX20 Kondensatpumpe",
    family: "drainage",
    description:
      "Kompakte Kondensatpumpe für Split-Klimageräte mit Wandmontage, bei denen das Kondensat abgepumpt werden muss. Überlaufalarm und Rückflussschutz sorgen für sicheren Betrieb; im Normalbetrieb pumpt sie automatisch alle 24 Stunden ab.",
    stats: [
      { label: FLOW, value: "20", unit: "l/h" },
      { label: HEAD, value: "15", unit: "m" },
    ],
    specs: [
      { label: FLOW, value: "20 l/h" },
      { label: HEAD, value: "15 m" },
      { label: "Netzanschluss", value: "100–240 V AC, 50–60 Hz" },
      { label: "Max. Wassertemperatur", value: "70 °C" },
      { label: "Behältervolumen", value: "120 ml" },
      { label: "Schalldruckpegel", value: "17 dB(A) in 1 m" },
      { label: "Sicherheitsschalter", value: "3 A" },
    ],
    features: [
      "Überlaufalarm",
      "Rückflussschutz",
      "Pumpt automatisch alle 24 Stunden ab, jeweils etwa 15 Sekunden",
      "Für Wasser von 0–70 °C",
      "Schimmelhemmender weißer Behälter",
    ],
    images: img("drx20", 1),
  },
  {
    slug: "drx300",
    name: "DRX300",
    fullName: "DUCA DRX300 Kondensatpumpe",
    family: "drainage",
    description:
      "Sammelt und fördert Kondensat automatisch aus Klima-, Kälte- und Entfeuchtungsgeräten, wenn ein Abfluss im freien Gefälle nicht möglich oder nicht praktikabel ist. Auch geeignet für Brennwertkessel sowie öl- und gasbefeuerte Brennwertgeräte.",
    stats: [
      { label: FLOW, value: "250", unit: "l/h" },
      { label: HEAD, value: "4.6", unit: "m" },
    ],
    specs: [
      { label: HEAD, value: "4,6 m" },
      { label: FLOW, value: "250 l/h" },
      { label: "Leistungsaufnahme", value: "25 W" },
      { label: "Behältervolumen", value: "2,3 l" },
      { label: "Schutzart", value: "IP44" },
      { label: "Schalldruckpegel", value: "≤ 50 dB(A) in 1 m" },
      { label: "Max. Wassertemperatur", value: "60 °C" },
      { label: "Netzanschluss", value: "110–240 V AC, 50–60 Hz" },
    ],
    features: [
      "Spaltpolmotor (AC)",
      "Automatischer Start und Stopp",
      "Überlaufalarm und Hochwassererkennung",
      "Thermischer Überlastschutz",
      "Transparenter, schimmelhemmender 2,3-l-Behälter für einfache Wartung",
      "Füllstanderkennung per Hall-Sensor für genaueres Abpumpen",
    ],
    images: img("drx300", 1),
  },
];

export const getFamily = (slug: string) => families.find((f) => f.slug === slug);
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const productsIn = (family: FamilySlug) => products.filter((p) => p.family === family);
export const pad2 = (n: number) => String(n).padStart(2, "0");
