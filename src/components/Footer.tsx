import Link from "next/link";
import { families } from "@/content/products";
import { contact, infoLinks, policyLinks, productRangePdf, social } from "@/content/site";
import { Logo } from "./Logo";
import { FacebookIcon, InstagramIcon, LinkedInIcon } from "./Icons";

const socialIcon = { Facebook: FacebookIcon, Instagram: InstagramIcon, LinkedIn: LinkedInIcon };

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy text-white">
      <div className="container-duca grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:py-20">
        <div>
          <p className="text-sm text-green">Telefon</p>
          <a href={contact.phoneHref} className="mt-2 block text-2xl hover:text-green">
            {contact.phone}
          </a>
          <a href={`mailto:${contact.email}`} className="mt-1 block text-white/80 hover:text-green">
            {contact.email}
          </a>
          <p className="mt-6 text-sm text-green">Ihr Ansprechpartner</p>
          <p className="mt-2 text-lg">{contact.person}</p>
          <p className="text-sm leading-6 text-white/60">{contact.role}</p>
        </div>

        <FooterCol title="Produkte">
          {families.map((f) => (
            <li key={f.slug}>
              <Link href={`/produkte/${f.slug}`} className="hover:text-green">
                {f.name}
              </Link>
            </li>
          ))}
          <li>
            <a href={productRangePdf.href} target="_blank" rel="noopener" className="hover:text-green">
              Produktkatalog (PDF)
            </a>
          </li>
        </FooterCol>

        <FooterCol title="Information">
          {infoLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="hover:text-green">
                {l.label}
              </Link>
            </li>
          ))}
        </FooterCol>

        <div>
          <FooterCol title="Rechtliches">
            {policyLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-green">
                  {l.label}
                </Link>
              </li>
            ))}
          </FooterCol>
          <p className="mt-8 text-sm text-green">Social Media</p>
          <div className="mt-3 flex gap-2">
            {social.map((s) => {
              const Icon = socialIcon[s.label];
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={`DUCA auf ${s.label}`}
                  className="grid size-10 place-items-center rounded-full border border-white/20 transition-colors hover:border-green hover:text-green"
                >
                  <Icon width={18} height={18} />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-duca flex flex-col gap-6 py-8 text-xs leading-5 text-white/55 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p>
              {year}© <strong className="text-white">DUCA®</strong>. DUCA ist eine Marke der Worimex Co.
            </p>
            <p>Entwickelt und hergestellt in der Türkei.</p>
          </div>
          <Logo className="h-7 w-auto" />
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-sm text-green">{title}</p>
      <ul className="mt-4 space-y-3 text-[15px] text-white/85">{children}</ul>
    </div>
  );
}
