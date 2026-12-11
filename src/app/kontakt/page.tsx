import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Fact } from "@/components/LegalPage";
import { ArrowRight, MailIcon, PhoneIcon } from "@/components/Icons";
import { contact, PLACEHOLDER, productRangePdf } from "@/content/site";

export const metadata: Metadata = {
  title: "Kontakt",
  description: `Kontakt zu DUCA in Deutschland: ${contact.person}, ${contact.role}, Telefon ${contact.phone}.`,
  alternates: { canonical: "/kontakt" },
};

export default function KontaktPage() {
  const hasEmail = contact.email !== PLACEHOLDER;
  return (
    <>
      <PageHero
        title="Sprechen Sie mit DUCA."
        lead={`${contact.person}, ${contact.role}, ist Ihr Ansprechpartner für Pumpenauswahl, Verfügbarkeit und Projekte.`}
        crumbs={[{ label: "Kontakt" }]}
      />

      <section className="bg-white py-20 lg:py-28">
        <div data-reveal-group="scale" className="container-duca grid gap-6 lg:grid-cols-3">
          <a
            href={contact.phoneHref}
            className="group relative flex flex-col justify-between gap-16 overflow-hidden rounded-[28px] bg-royal p-8 text-white transition-colors hover:bg-royal-700 sm:p-10 lg:row-span-2"
          >
            <span aria-hidden className="watermark absolute -right-8 -bottom-6 text-[11rem] transition-transform duration-700 group-hover:-translate-x-4">D</span>
            <span className="relative grid size-14 place-items-center rounded-full border border-white/20">
              <span aria-hidden className="absolute inset-0 rounded-full border border-green/50" style={{ animation: "ring 2.6s ease-out infinite" }} />
              <PhoneIcon width={24} height={24} className="text-green" />
            </span>
            <div className="relative">
              <p className="text-sm text-white/70">Telefon</p>
              <p className="mt-2 text-4xl font-semibold tracking-tight">{contact.phone}</p>
              <p className="mt-6 text-sm text-white/70">
                {contact.person}, {contact.role}
              </p>
            </div>
          </a>

          <div className="flex flex-col gap-10 rounded-[28px] bg-mist p-8 sm:p-10">
            <span className="grid size-12 place-items-center rounded-full bg-white text-lg font-semibold text-royal">MY</span>
            <div>
              <p className="text-sm text-muted">Ihr Ansprechpartner</p>
              <p className="mt-2 text-xl font-semibold text-ink">{contact.person}</p>
              <p className="mt-1 text-muted">{contact.role}</p>
            </div>
          </div>

          {hasEmail ? (
            <a
              href={`mailto:${contact.email}`}
              className="group flex flex-col gap-10 rounded-[28px] bg-mist p-8 ring-1 ring-transparent transition hover:ring-royal sm:p-10"
            >
              <MailIcon width={26} height={26} className="text-royal" />
              <div>
                <p className="text-sm text-muted">E-Mail</p>
                <p className="mt-2 text-xl font-semibold text-ink group-hover:text-royal">
                  {/* Wrap after the @ only, never inside the domain. */}
                  {contact.email.split("@")[0]}@<wbr />
                  {contact.email.split("@")[1]}
                </p>
              </div>
            </a>
          ) : (
            <div className="flex flex-col gap-10 rounded-[28px] bg-mist p-8 sm:p-10">
              <MailIcon width={26} height={26} className="text-royal" />
              <div>
                <p className="text-sm text-muted">E-Mail</p>
                <p className="mt-2 text-xl font-semibold text-ink">
                  <Fact value={contact.email} hint="E-Mail-Adresse" />
                </p>
              </div>
            </div>
          )}

          <Link
            href="/impressum"
            className="group flex flex-col gap-10 rounded-[28px] bg-mist p-8 ring-1 ring-transparent transition hover:ring-royal sm:p-10 lg:col-span-2"
          >
            <ArrowRight width={26} height={26} className="text-royal transition-transform group-hover:translate-x-1" />
            <div>
              <p className="text-sm text-muted">Anbieter</p>
              <p className="mt-2 text-xl font-semibold text-ink group-hover:text-royal">Firmenangaben im Impressum</p>
            </div>
          </Link>
        </div>
      </section>

      <section className="bg-navy py-16 text-white">
        <div className="container-duca flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-2xl font-semibold">Das ganze Programm auf einen Blick</p>
            <p className="mt-1 text-white/70">Der DUCA Produktkatalog 2026 als PDF (Englisch).</p>
          </div>
          <a
            href={productRangePdf.href}
            target="_blank"
            rel="noopener"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-green px-6 text-[15px] font-semibold text-ink transition-colors hover:bg-white active:scale-[0.97]"
          >
            Katalog öffnen
          </a>
        </div>
      </section>
    </>
  );
}
