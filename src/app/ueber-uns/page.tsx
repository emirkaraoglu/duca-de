import type { Metadata } from "next";
import { Words } from "@/components/motion/Words";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { PhoneIcon } from "@/components/Icons";
import { contact, productRangePdf } from "@/content/site";

export const metadata: Metadata = {
  title: "Über DUCA",
  description:
    "DUCA ist eine türkische Pumpenmarke, gegründet 2017, mit Lieferungen in 35 Länder. In Deutschland ist Mehmet Yılmaz, Länderdirektor Deutschland, Ihr Ansprechpartner.",
  alternates: { canonical: "/ueber-uns" },
};

const figures = [
  ["2017", "Gründung der Marke DUCA"],
  ["35+", "Länder, in die DUCA liefert"],
  ["6+", "Produktfamilien"],
  ["100+", "Produkttypen"],
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Wir produzieren in der Türkei und liefern in 35 Länder."
        lead="DUCA entwickelt und fertigt Pumpen für Heizkessel, Wohngebäude und gewerbliche Projekte."
        crumbs={[{ label: "Über DUCA" }]}
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="container-duca grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div data-reveal>
            <h2 className="text-4xl leading-tight font-normal tracking-tight sm:text-5xl">
              <Words text="Pumpen, gemacht für" /> <span className="text-royal"><Words text="Menschen." delay={200} /></span>
            </h2>
            <div className="mt-8 space-y-5 text-[17px] leading-8 text-muted">
              <p>
                DUCA ist eine türkische Marke, gegründet 2017. Seit 2018 ist DUCA auf dem europäischen Markt vertreten und liefert
                heute aus dem Distributionszentrum in Istanbul in 35 Länder. 2025 hat DUCA ein neues Werk bezogen, das für eine
                effizientere Fertigung gebaut wurde.
              </p>
              <p>
                Statt komplizierter Technik und Monopolprodukten bietet DUCA Pumpen, die einfach zu installieren, energieeffizient
                und preiswert sind, mit Lösungen für Installateure und Endkunden gleichermaßen.
              </p>
            </div>
          </div>
          <div data-reveal="clip" className="relative aspect-[6/5] overflow-hidden rounded-[28px] bg-mist">
            <div data-parallax="-14" className="absolute inset-x-0 -inset-y-[10%]">
              <Image
                src="/site/about-side.webp"
                alt="DUCA Ingenieure besprechen eine Pumpenkonstruktion"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy py-20 text-white lg:py-24">
        <dl data-reveal-group className="container-duca grid grid-cols-2 gap-y-12 lg:grid-cols-4">
          {figures.map(([k, v]) => (
            <div key={k} className="border-l border-white/15 pl-6">
              <dt className="text-5xl font-bold tracking-tight lg:text-6xl">
                {/^\d{1,3}\+?$/.test(k) ? (
                  <>
                    <span data-count={k.replace("+", "")}>{k.replace("+", "")}</span>
                    {k.endsWith("+") ? "+" : ""}
                  </>
                ) : (
                  k
                )}
              </dt>
              <dd className="mt-3 text-sm text-white/60">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-mist py-20 lg:py-28">
        <div className="container-duca grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div data-reveal>
            <h2 className="eyebrow-bar text-3xl font-normal tracking-tight sm:text-4xl">DUCA in Deutschland</h2>
            <div className="mt-8 space-y-5 text-[17px] leading-8 text-muted">
              <p>
                In Deutschland bietet DUCA das Programm für die Haustechnik an: ERP-Umwälzpumpen, die Home-Booster-
                Druckerhöhungspumpe, Warmwasser-Zirkulationspumpen und Kondensatpumpen.
              </p>
              <p>
                {contact.person}, {contact.role}, ist Ihr direkter Ansprechpartner für Pumpenauswahl, Verfügbarkeit und
                Projekte.
              </p>
            </div>
          </div>
          <div data-reveal="right" className="flex flex-col justify-center gap-5 rounded-[28px] bg-white p-8 ring-1 ring-line sm:p-12">
            <p className="text-2xl font-semibold text-ink">Sprechen Sie mit uns.</p>
            <p className="text-muted">Rufen Sie an oder schauen Sie sich die Kontaktmöglichkeiten an.</p>
            <div className="flex flex-wrap gap-3">
              <a
                href={contact.phoneHref}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[15px] font-semibold text-green transition-colors hover:bg-navy active:scale-[0.97]"
              >
                <PhoneIcon width={18} height={18} /> {contact.phone}
              </a>
              <Link
                href="/kontakt"
                className="inline-flex h-12 items-center rounded-full border border-line px-6 text-[15px] font-semibold hover:border-royal hover:text-royal"
              >
                Kontakt
              </Link>
            </div>
            <a href={productRangePdf.href} target="_blank" rel="noopener" className="text-sm font-semibold text-royal hover:underline">
              {productRangePdf.label}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
