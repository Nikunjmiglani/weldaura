import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import ProductCard from "@/components/ProductCard";
import { MATERIALS, PRODUCTS, getMaterial } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return MATERIALS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const material = getMaterial(slug);
  if (!material) return {};
  return {
    title: `${material.label} designs`,
    description: `Weldaura designs in ${material.label}: premium craftsmanship, custom finishes and on-time delivery across Delhi NCR.`,
    alternates: { canonical: `/status/${material.slug}` },
  };
}

export default async function MaterialPage({ params }: Props) {
  const { slug } = await params;
  const material = getMaterial(slug);
  if (!material) notFound();

  const items = PRODUCTS.filter((p) => p.material === material.slug);

  return (
    <>
      <PageHero
        title={material.label}
        crumbs={[{ label: "Solutions", href: "/solutions" }, { label: material.label }]}
        intro={`Weldaura designs in ${material.label}, crafted with precision and premium finishes.`}
      />
      <section className="bg-paper pb-24 md:pb-32">
        <div className="wrap grid gap-x-8 gap-y-14 md:grid-cols-2">
          {items.map((p) => (
            <ProductCard key={p.slug} product={p} sizes="(min-width: 768px) 50vw, 100vw" />
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
