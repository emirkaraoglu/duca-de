import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { FamilyListing } from "@/components/FamilyListing";
import { families, getFamily, productsIn } from "@/content/products";

export function generateStaticParams() {
  return families.map((f) => ({ family: f.slug }));
}

export async function generateMetadata({ params }: PageProps<"/produkte/[family]">): Promise<Metadata> {
  const f = getFamily((await params).family);
  if (!f) return {};
  return {
    title: `${f.name}: ${f.tagline}`,
    description: f.intro,
    alternates: { canonical: `/produkte/${f.slug}` },
  };
}

export default async function FamilyPage({ params }: PageProps<"/produkte/[family]">) {
  const family = getFamily((await params).family);
  if (!family) notFound();
  const items = productsIn(family.slug);
  return (
    <>
      <PageHero title={family.name} lead={family.intro} crumbs={[{ href: "/produkte", label: "Produkte" }, { label: family.name }]} />
      <FamilyListing family={family} items={items} />
    </>
  );
}
