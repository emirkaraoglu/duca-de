import Image from "next/image";
import Link from "next/link";
import { HeroSlider, type HeroSlide } from "@/components/HeroSlider";
import { FactoryVideo } from "@/components/FactoryVideo";
import { LazyVideo } from "@/components/LazyVideo";
import { ArrowRight, PhoneIcon } from "@/components/Icons";
import { SlidingText } from "@/components/motion/SlidingText";
import { Words } from "@/components/motion/Words";
import { families, getProduct, pad2, products, productsIn } from "@/content/products";
import { contact, de } from "@/content/site";

const p = (slug: string) => getProduct(slug)!;

const slides: HeroSlide[] = [
  {
    href: "/produkt/cosmo-plus",
    image: "/site/hero/cosmo-plus.webp",
    imageAlt: p("cosmo-plus").fullName,
    title: "Der neue Maßstab für Leistung.",
    text: "Die neue Pumpengeneration von DUCA arbeitet leise, regelt den Druck ausgewogen und ist auf eine lange Lebensdauer ausgelegt. Dank kompakter Bauform passt sie auch in enge Einbausituationen, für Heiz- und Kühlsysteme.",
    stats: p("cosmo-plus").stats,
  },
  {
    href: "/produkte/erp-circulator",
    image: "/site/hero/cosmo-xl.webp",
    imageAlt: p("cosmo-xl").fullName,
    title: "Kraft und Leistung, gleichmäßig verteilt.",
    text: "Die COSMO-Umwälzpumpen eignen sich für Wandkessel, Warm- und Kaltwasserkreise sowie Zentral- und Fernwärmesysteme. Auch in den Mischkreisen größerer Anlagen lassen sie sich einsetzen.",
    stats: p("cosmo-xl").stats,
  },
  {
    href: "/produkt/force-master",
    image: "/site/hero/force-master.webp",
    imageAlt: p("force-master").fullName,
    title: "Mehr Druck im Wasser, mehr Komfort.",
    text: p("force-master").description,
    stats: p("force-master").stats,
  },
  {
    href: "/produkt/heat-master-l",
    image: "/site/hero/heat-master-l.webp",
    imageAlt: p("heat-master-l").fullName,
    title: "Warmes Wasser, sobald der Hahn aufgeht.",
    text: p("heat-master-l").description,
    stats: p("heat-master-l").stats,
  },
  {
    href: "/produkt/tre3l",
    image: "/site/hero/tre3l.webp",
    imageAlt: p("tre3l").fullName,
    title: "Zuverlässige Umwälzung, jeden Tag.",
    text: p("tre3l").description,
    stats: p("tre3l").stats,
  },
];

export default function Home() {
  return (
    <>
      <h1 className="sr-only">DUCA Deutschland: Umwälzpumpen, Druckerhöhungspumpen, Zirkulationspumpen und Kondensatpumpen</h1>
      <HeroSlider slides={slides} />
      <FactoryVideo />
      <FamiliesSection />
      <CosmoPlusIntro />
      <ContactBand />
    </>
  );
}

const isNumber = (v: string) => /^\d+(\.\d+)?$/.test(v);

function FamiliesSection() {
  return (
    <section className="relative overflow-hidden bg-navy pt-20 pb-28 text-white lg:pt-28 lg:pb-36">
      <SlidingText rows={["ERP CIRCULATOR  HOME BOOSTER  ", "ZIRKULATION  DRAINAGE  ERP CIRCULATOR"]} className="mb-12 lg:mb-20" />
      <div className="container-duca">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="eyebrow-bar text-3xl font-normal tracking-[0.18em] sm:text-4xl">PRODUKTE</h2>
          <p className="max-w-md text-[15px] leading-7 font-light text-white/70">
            Das DUCA Programm für die Haustechnik in Deutschland, in vier Produktfamilien.
          </p>
        </div>

        <ul data-reveal-group className="mt-12 grid grid-cols-2 border-t border-l border-white/10 lg:mt-20 lg:grid-cols-4 lg:border-t-0">
          {families.map((f) => {
            const count = productsIn(f.slug).length;
            return (
              <li key={f.slug} className="border-r border-b border-white/10 lg:border-b-0">
                <Link
                  href={`/produkte/${f.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden p-4 transition-colors duration-500 hover:bg-white/[0.035] sm:p-6 lg:p-8"
                >
                  <span
                    aria-hidden
                    className="absolute top-[30%] left-1/2 size-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-royal/0 blur-3xl transition-colors duration-700 group-hover:bg-royal/70"
                  />
                  <div className="relative aspect-square">
                    {f.image && (
                      <Image
                        src={f.image}
                        alt={`DUCA ${f.name}: ${f.tagline}`}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="object-contain p-2 transition-transform sm:p-4 duration-700 ease-[var(--ease-out-soft)] group-hover:-translate-y-3 group-hover:scale-[1.07]"
                      />
                    )}
                  </div>
                  <p className="relative mt-4 text-lg font-semibold sm:mt-6 sm:text-2xl">{f.name}</p>
                  <p className="relative mt-1 text-xs text-white/60 sm:mt-2 sm:text-sm">{f.tagline}</p>
                  <p className="relative mt-6 flex items-center justify-between text-xs text-white/50 sm:mt-10 sm:text-sm">
                    {pad2(count)} {count === 1 ? "Produkt" : "Produkte"}
                    <span className="grid size-8 place-items-center rounded-full border border-white/15 sm:size-9 text-green transition-[background-color,border-color,color] duration-300 group-hover:border-green group-hover:bg-green group-hover:text-ink">
                      <ArrowRight width={16} height={16} />
                    </span>
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function CosmoPlusIntro() {
  const cosmo = p("cosmo-plus");
  return (
    <section className="bg-navy pb-24 lg:pb-32">
      <div className="container-duca">
        <div data-reveal="scale" className="grid overflow-hidden rounded-[28px] bg-white lg:grid-cols-[1.15fr_1fr]">
          <div className="relative flex flex-col items-center overflow-hidden bg-[#fdfdfd] px-6 pt-10 pb-6 lg:border-r lg:border-line lg:px-12 lg:pt-14">
            <span className="rounded-full border border-orange-400 px-4 py-1 text-xs font-medium text-orange-700">Neu</span>
            <p
              aria-hidden
              data-parallax-x="-14"
              className="mt-4 text-[5.5rem] leading-none font-extrabold tracking-tight text-transparent [-webkit-text-stroke:1.5px_#c9d1df] sm:text-[8rem] lg:text-[9rem]"
            >
              COSMO+
            </p>
            <div data-parallax="-6" className="-mt-10 w-full max-w-[460px] sm:-mt-16">
              <LazyVideo
                className="aspect-square w-full [mask-image:radial-gradient(closest-side,#000_80%,transparent)]"
                src="/site/intro-cosmo-plus.mp4"
                poster="/site/intro-cosmo-plus-poster.webp"
                label="Die COSMO+ Umwälzpumpe dreht sich"
              />
            </div>
          </div>
          <div data-reveal="fade" className="flex flex-col justify-center gap-8 px-7 py-12 sm:px-12 lg:py-16" style={{ ["--d" as string]: "200ms" }}>
            <p className="text-3xl leading-tight font-bold tracking-tight text-ink sm:text-4xl">
              <Words text="Im Vergleich zur Vorgängergeneration" delay={250} step={40} />{" "}
              <span className="text-royal">
                <Words text="bis zu 50 Prozent" delay={500} step={40} />
              </span>{" "}
              <Words text="höhere Produktivität." delay={680} step={40} />
            </p>
            <p className="text-[15px] leading-7 text-muted">{cosmo.description}</p>
            <dl className="flex gap-10">
              {cosmo.stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-xs text-muted">{s.label}</dt>
                  <dd className="mt-1 text-3xl font-bold tracking-tight">
                    <span data-count={isNumber(s.value) ? s.value : undefined}>{de(s.value)}</span>
                    <span className="ml-1 text-xs font-normal text-muted">{s.unit}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <div>
              <Link
                href="/produkt/cosmo-plus"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-royal px-6 text-[15px] font-semibold text-white transition-[background-color,transform] hover:bg-royal-700 active:scale-[0.97]"
              >
                COSMO+ entdecken <ArrowRight width={18} height={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const facts: { value: string; count?: string; suffix?: string; text: string }[] = [
  { value: "2017", text: "Gründung der Marke DUCA" },
  { value: "35", count: "35", text: "Länder, in die DUCA liefert" },
  { value: String(products.length), count: String(products.length), text: "Pumpen in vier Produktfamilien" },
  { value: "100+", count: "100", suffix: "+", text: "Produkttypen im DUCA Programm" },
];

function ContactBand() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="container-duca grid items-center gap-12 lg:grid-cols-2">
        <div data-reveal>
          <h2 className="text-4xl leading-tight font-normal tracking-tight text-ink sm:text-5xl">
            <Words text="DUCA in Deutschland." />
            <br />
            <span className="text-royal">
              <Words text="Persönlich erreichbar." delay={220} />
            </span>
          </h2>
          <p className="mt-6 max-w-lg text-[17px] leading-8 text-muted">
            Fragen zur Pumpenauswahl, zu Verfügbarkeit oder zu einem Projekt? {contact.person}, {contact.role}, ist Ihr
            direkter Ansprechpartner für DUCA Pumpen.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={contact.phoneHref}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-royal px-6 text-[15px] font-semibold text-white transition-[background-color,transform] hover:bg-royal-700 active:scale-[0.97]"
            >
              <PhoneIcon width={18} height={18} /> {contact.phone}
            </a>
            <Link
              href="/kontakt"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-line px-6 text-[15px] font-semibold text-ink transition-colors hover:border-royal hover:text-royal"
            >
              Kontakt
            </Link>
          </div>
        </div>
        <dl data-reveal-group="scale" className="grid grid-cols-2 gap-px overflow-hidden rounded-[28px] bg-line ring-1 ring-line">
          {facts.map((f) => (
            <div key={f.text} className="group bg-white p-7 transition-colors duration-500 hover:bg-mist sm:p-9">
              <dt className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {f.count ? (
                  <>
                    <span data-count={f.count}>{f.count}</span>
                    {f.suffix}
                  </>
                ) : (
                  f.value
                )}
              </dt>
              <dd className="mt-2 text-sm leading-6 text-muted">{f.text}</dd>
              <span aria-hidden className="mt-6 block h-0.5 w-8 rounded-full bg-green transition-[width] duration-500 group-hover:w-16" />
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
