import type { Metadata } from "next";
import { Fact, LegalPage } from "@/components/LegalPage";
import { contact, PLACEHOLDER, provider, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Impressum",
  description: `Impressum von ${site.name}: Anbieterkennzeichnung nach § 5 DDG.`,
  alternates: { canonical: "/impressum" },
};

// Anbieterkennzeichnung nach § 5 Digitale-Dienste-Gesetz (DDG).
// Provider facts live in src/content/site.ts; every [PLACEHOLDER] must be filled before launch.
export default function ImpressumPage() {
  return (
    <LegalPage title="Impressum" note="Stand: Dezember 2026.">
      <h2>Angaben gemäß § 5 DDG</h2>
      <address>
        <Fact value={provider.company} hint="Firmenname mit Rechtsform" />
        <br />
        <Fact value={provider.street} hint="Straße und Hausnummer" />
        <br />
        <Fact value={provider.city} hint="PLZ und Ort" />
        <br />
        {provider.country}
      </address>

      {/* Hidden until the representative is known (Emir, 11 December 2026). Fill provider.representative in site.ts. */}
      {provider.representative !== PLACEHOLDER && (
        <>
          <h3>Vertreten durch</h3>
          <p>{provider.representative}</p>
        </>
      )}

      <h3>Kontakt</h3>
      <p>
        Telefon: <a href={provider.phoneHref}>{provider.phone}</a>
        <br />
        E-Mail: <Fact value={provider.email} />
      </p>

      <h3>Registereintrag</h3>
      <p>
        {provider.register}
        <br />
        MERSIS-Nr.: {provider.mersis}
      </p>

      {provider.vatId && (
        <>
          <h3>Umsatzsteuer-Identifikationsnummer</h3>
          <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: {provider.vatId}</p>
        </>
      )}

      <h2>Ansprechpartner in Deutschland</h2>
      <p>
        {contact.person}, {contact.role}
        <br />
        Telefon: <a href={contact.phoneHref}>{contact.phone}</a>
        <br />
        E-Mail: <Fact value={contact.email} />
      </p>

      <h2>Verbraucherstreitbeilegung</h2>
      <p>
        <Fact value="[PLACEHOLDER]" hint="vom Anbieter zu bestätigen" /> Wir sind nicht bereit und nicht verpflichtet, an
        Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
      </p>
    </LegalPage>
  );
}
