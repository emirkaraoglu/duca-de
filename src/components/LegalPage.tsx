import { PageHero } from "./PageHero";

/** Inner page for legal texts (Impressum, Datenschutz): page opener + a readable text column. */
export function LegalPage({
  title,
  lead,
  note,
  children,
}: {
  title: string;
  lead?: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHero title={title} lead={lead} crumbs={[{ label: title }]} />
      <section className="bg-white py-16 lg:py-24">
        <div className="container-duca">
          <article data-reveal className="prose-legal max-w-3xl">
            {children}
          </article>
          {note && <p className="mt-12 max-w-3xl border-t border-line pt-6 text-sm text-muted">{note}</p>}
        </div>
      </section>
    </>
  );
}

/** Shows a fact, or a highlighted marker while the fact is still missing. */
export function Fact({ value, hint }: { value: string; hint?: string }) {
  if (value !== "[PLACEHOLDER]") return /^[^\s@]+@[^\s@]+$/.test(value) ? <a href={`mailto:${value}`}>{value}</a> : <>{value}</>;
  return (
    <mark className="rounded bg-amber-100 px-1.5 py-0.5 font-mono text-[13px] text-amber-900">
      [PLACEHOLDER{hint ? `: ${hint}` : ""}]
    </mark>
  );
}
