import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export default function NotFound() {
  return (
    <PageHero title="Seite nicht gefunden." lead="Die gesuchte Seite wurde verschoben oder existiert nicht mehr.">
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/produkte" className="inline-flex h-12 items-center rounded-full bg-green px-6 text-[15px] font-semibold text-ink hover:bg-white">
          Zu den Produkten
        </Link>
        <Link href="/" className="inline-flex h-12 items-center rounded-full border border-white/40 px-6 text-[15px] font-semibold hover:border-green hover:text-green">
          Startseite
        </Link>
      </div>
    </PageHero>
  );
}
