import type { Metadata } from "next";
import Link from "next/link";
import { Fact, LegalPage } from "@/components/LegalPage";
import { provider, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Datenschutz",
  description: `Datenschutzerklärung von ${site.name}: keine Cookies, keine Analyse-Tools, YouTube-Video erst nach Klick.`,
  alternates: { canonical: "/datenschutz" },
};

// Written for what this site actually does: static pages, no cookies, no forms, no analytics, fonts served locally,
// the YouTube film only after a click. Update it if any of that changes, and have it checked before launch.
export default function DatenschutzPage() {
  return (
    <LegalPage
      title="Datenschutz"
      lead="Diese Website setzt keine Cookies, nutzt keine Analyse-Tools und hat keine Formulare."
      note="Stand: Dezember 2026."
    >
      <h2>1. Verantwortlicher</h2>
      <p>Verantwortlich für die Datenverarbeitung auf dieser Website im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:</p>
      <address>
        <Fact value={provider.company} hint="Firmenname mit Rechtsform" />
        <br />
        <Fact value={provider.street} />
        <br />
        <Fact value={provider.city} />
        <br />
        {provider.country}
        <br />
        Telefon: <Fact value={provider.phone} />
        <br />
        E-Mail: <Fact value={provider.email} />
      </address>
      <p>
        Weitere Angaben finden Sie im <Link href="/impressum">Impressum</Link>. Einen Datenschutzbeauftragten haben wir{" "}
        <Fact value="[PLACEHOLDER]" hint="benannt: Name und Kontakt / nicht benannt" />.
      </p>

      <h2>2. Aufruf der Website und Server-Logfiles</h2>
      <p>
        Beim Aufruf dieser Website speichert der Webserver automatisch Informationen, die Ihr Browser übermittelt:
      </p>
      <ul>
        <li>IP-Adresse des anfragenden Geräts</li>
        <li>Datum und Uhrzeit des Abrufs</li>
        <li>aufgerufene Seite oder Datei</li>
        <li>Referrer-URL (die zuvor besuchte Seite)</li>
        <li>verwendeter Browser und Betriebssystem</li>
        <li>übertragene Datenmenge und HTTP-Statuscode</li>
      </ul>
      <p>
        Diese Daten sind technisch erforderlich, um die Website auszuliefern und ihre Sicherheit und Stabilität zu
        gewährleisten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse liegt im sicheren und
        fehlerfreien Betrieb der Website. Die Logfiles werden nach <Fact value="[PLACEHOLDER]" hint="Anzahl" /> Tagen gelöscht,
        sofern sie nicht zur Aufklärung eines Sicherheitsvorfalls länger benötigt werden.
      </p>
      <p>
        Die Website wird betrieben auf Servern von <Fact value="[PLACEHOLDER]" hint="Hosting-Anbieter und Standort" />. Mit dem
        Anbieter besteht ein Vertrag zur Auftragsverarbeitung nach Art. 28 DSGVO.
      </p>

      <h2>3. Keine Cookies, keine Analyse</h2>
      <p>
        Diese Website setzt keine Cookies und speichert keine Informationen auf Ihrem Endgerät. Wir verwenden keine Analyse-,
        Tracking- oder Werbe-Tools. Ein Cookie-Banner ist deshalb nicht erforderlich.
      </p>

      <h2>4. Schriftarten</h2>
      <p>
        Die Schriftart Figtree wird von unserem eigenen Server geladen. Beim Seitenaufruf wird keine Verbindung zu Servern
        Dritter, etwa Google Fonts, hergestellt.
      </p>

      <h2>5. YouTube-Video</h2>
      <p>
        Auf der Startseite können Sie einen Film über unsere Fertigung ansehen. Das Video wird erst geladen, wenn Sie auf
        „Play“ klicken. Vorher werden keine Daten an YouTube übertragen.
      </p>
      <p>
        Nach dem Klick wird das Video über youtube-nocookie.com von der Google Ireland Limited, Gordon House, Barrow Street,
        Dublin 4, Irland, geladen. Dabei werden insbesondere Ihre IP-Adresse, die aufgerufene Seite und technische Angaben zu
        Ihrem Browser an Google übermittelt. Google kann dabei Informationen auf Ihrem Endgerät speichern oder auslesen, und
        Daten können an die Google LLC in den USA übertragen werden. Die Google LLC ist nach dem EU-US Data Privacy Framework
        zertifiziert; für diese Übermittlung besteht damit ein Angemessenheitsbeschluss der EU-Kommission (Art. 45 DSGVO).
      </p>
      <p>
        Rechtsgrundlage ist Ihre Einwilligung durch den Klick auf „Play“ (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG). Sie
        können sie jederzeit für die Zukunft widerrufen, indem Sie das Video schließen und nicht erneut starten. Weitere
        Informationen:{" "}
        <a href="https://policies.google.com/privacy?hl=de" target="_blank" rel="noopener">
          Datenschutzerklärung von Google
        </a>
        .
      </p>

      <h2>6. Links zu sozialen Netzwerken und Dokumenten</h2>
      <p>
        Die Symbole für Facebook, Instagram und LinkedIn sind einfache Links. Erst wenn Sie einen davon anklicken, wird die
        jeweilige Plattform aufgerufen; dann gilt deren Datenschutzerklärung. Datenblätter und Kataloge (PDF) werden von
        unserem eigenen Server geladen.
      </p>

      <h2>7. Kontakt per Telefon oder E-Mail</h2>
      <p>
        Wenn Sie uns anrufen oder eine E-Mail schreiben, verarbeiten wir Ihre Angaben (zum Beispiel Name, Telefonnummer,
        E-Mail-Adresse und Ihr Anliegen), um Ihre Anfrage zu beantworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, wenn
        die Anfrage einen Vertrag oder dessen Anbahnung betrifft, sonst Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an
        der Beantwortung von Anfragen). Wir löschen die Daten, wenn sie nicht mehr erforderlich sind und keine gesetzlichen
        Aufbewahrungspflichten entgegenstehen.
      </p>

      <h2>8. Verschlüsselung</h2>
      <p>
        Diese Website nutzt eine SSL/TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie an „https://“ in der
        Adresszeile Ihres Browsers.
      </p>

      <h2>9. Ihre Rechte</h2>
      <p>Sie haben gegenüber uns folgende Rechte hinsichtlich Ihrer personenbezogenen Daten:</p>
      <ul>
        <li>Auskunft (Art. 15 DSGVO)</li>
        <li>Berichtigung (Art. 16 DSGVO)</li>
        <li>Löschung (Art. 17 DSGVO)</li>
        <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
        <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
        <li>Widerruf einer erteilten Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO)</li>
      </ul>
      <p>
        <strong>Widerspruchsrecht (Art. 21 DSGVO):</strong> Soweit wir Daten auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO
        verarbeiten, können Sie aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit widersprechen.
      </p>
      <p>
        Sie haben außerdem das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren (Art. 77 DSGVO), insbesondere
        in dem Bundesland Ihres Wohnorts oder an unserem Sitz. Zuständig für uns ist{" "}
        <Fact value="[PLACEHOLDER]" hint="Aufsichtsbehörde des Bundeslands am Firmensitz" />.
      </p>
      <p>
        Für alle Anfragen zum Datenschutz genügt eine E-Mail an <Fact value={provider.email} />.
      </p>
    </LegalPage>
  );
}
