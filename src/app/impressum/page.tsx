import type { Metadata } from "next";
import { Fact, LegalPage } from "@/components/LegalPage";
import { contact, provider, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Impressum",
  description: `Impressum von ${site.name}: Anbieterkennzeichnung nach § 5 DDG.`,
  alternates: { canonical: "/impressum" },
};

// Anbieterkennzeichnung nach § 5 Digitale-Dienste-Gesetz (DDG) und § 18 Abs. 2 Medienstaatsvertrag (MStV).
// The provider's details have not been supplied yet: every [PLACEHOLDER] must be filled before launch (src/content/site.ts).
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

      <h3>Vertreten durch</h3>
      <p>
        <Fact value={provider.representative} hint="Geschäftsführer oder andere vertretungsberechtigte Person" />
      </p>

      <h3>Kontakt</h3>
      <p>
        Telefon: <Fact value={provider.phone} />
        <br />
        E-Mail: <Fact value={provider.email} />
      </p>

      <h3>Registereintrag</h3>
      <p>
        <Fact value={provider.register} hint="Registergericht und Registernummer" />
      </p>

      <h3>Umsatzsteuer-Identifikationsnummer</h3>
      <p>
        Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: <Fact value={provider.vatId} />
      </p>

      <h3>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h3>
      <p>
        <Fact value={provider.contentResponsible} hint="Name und Anschrift" />
      </p>

      <h2>Ansprechpartner in Deutschland</h2>
      <p>
        {contact.person}, {contact.role}
        <br />
        Telefon: <a href={contact.phoneHref}>{contact.phone}</a>
      </p>

      <h2>Marke</h2>
      <p>DUCA ist eine Marke der Worimex Co., Istanbul, Türkei.</p>

      <h2>Verbraucherstreitbeilegung</h2>
      <p>
        <Fact value="[PLACEHOLDER]" hint="vom Anbieter zu bestätigen" /> Wir sind nicht bereit und nicht verpflichtet, an
        Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
      </p>
    </LegalPage>
  );
}
