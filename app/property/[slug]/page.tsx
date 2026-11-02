import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import Photo from "@/components/Photo";
import ProductCard from "@/components/ProductCard";
import TemperLine from "@/components/TemperLine";
import { PRODUCTS, SITE, getMaterial, getProduct } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.title,
    description: product.summary,
    alternates: { canonical: `/property/${product.slug}` },
    openGraph: { images: [{ url: product.image }] },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const material = getMaterial(product.material);
  const others = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);
  const waText = encodeURIComponent(`Hi Weldaura, I'm interested in ${product.title}.`);

  return (
    <>
      <section className="bg-paper pb-24 pt-10 md:pb-32 md:pt-14">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="text-sm text-ink/70">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="link-line">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/portfolio" className="link-line">
                  Portfolio
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{product.title}</li>
            </ol>
          </nav>

          <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <div className="plate relative aspect-[4/3] w-full overflow-hidden bg-paper-2">
                <Photo src={product.image} alt={product.alt} priority sizes="(min-width: 1024px) 58vw, 100vw" />
              </div>
            </div>

            <div className="lg:col-span-5 lg:pt-4">
              {material && (
                <Link href={`/status/${material.slug}`} className="link-line font-semibold">
                  {material.label}
                </Link>
              )}
              <h1 className="display-lg mt-3 text-balance">{product.title}</h1>
              <p className="mt-2 text-ink/65">{product.type}</p>
              <TemperLine className="my-8 w-32" />
              <p className="max-w-[48ch] text-lg text-ink/80">{product.summary}</p>

              <ul className="mt-8 grid gap-2">
                {product.specs.map((s) => (
                  <li key={s} className="flex items-start gap-3">
                    <span aria-hidden="true" className="temper-bg mt-[0.8em] h-[3px] w-5 shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-wrap gap-3">
                <Link href={`/contact-us?product=${encodeURIComponent(product.title)}`} className="btn btn-dark">
                  Enquire about this design
                </Link>
                <a href={`${SITE.whatsapp}?text=${waText}`} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                  Ask on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper-2 py-24 md:py-28">
        <div className="wrap">
          <h2 className="display-lg">More from Weldaura</h2>
          <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-3">
            {others.map((p) => (
              <ProductCard key={p.slug} product={p} ratio="aspect-[4/5]" sizes="(min-width: 768px) 33vw, 100vw" />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
