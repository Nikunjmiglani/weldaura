import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import BrandMarquee from "@/components/BrandMarquee";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import Photo from "@/components/Photo";
import ProductCard from "@/components/ProductCard";
import SparkField from "@/components/SparkField";
import TemperLine from "@/components/TemperLine";
import { HOME_FAQS, IMAGES, PRACTICES, PRODUCTS, SITE, TESTIMONIALS, WHY } from "@/lib/data";

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

const SPANS = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7", "md:col-span-12"];
const RATIOS = ["aspect-[4/3]", "aspect-[4/5]", "aspect-[4/5]", "aspect-[4/3]", "aspect-[21/9]"];
const SIZES = [
  "(min-width: 768px) 58vw, 100vw",
  "(min-width: 768px) 40vw, 100vw",
  "(min-width: 768px) 40vw, 100vw",
  "(min-width: 768px) 58vw, 100vw",
  "100vw",
];

export default function HomePage() {
  const heroProduct = PRODUCTS[2];

  return (
    <>
      {/* HERO: the one big moment. Move the pointer over it. */}
      <section className="on-dark relative isolate overflow-hidden bg-ink text-arc">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_72%_70%,rgba(53,96,216,0.22),transparent_70%),radial-gradient(40%_40%_at_20%_10%,rgba(230,203,130,0.08),transparent_70%)]" />
        <SparkField origin={{ x: 0.74, y: 0.62 }} />
        <div className="wrap relative grid min-h-[calc(100svh-72px)] items-end gap-12 pb-14 pt-16 md:grid-cols-12 md:pb-20">
          <div className="md:col-span-7">
            <h1 className="display-xl">
              <span className="rise">
                <span style={delay(0.1)}>Weldaura’s</span>
              </span>
              <span className="rise">
                <span style={delay(0.22)}>craftsmanship</span>
              </span>
              <span className="rise">
                <span style={delay(0.34)}>trusted nationwide.</span>
              </span>
            </h1>
            <p className="mt-8 max-w-[52ch] text-lg text-arc/80">
              15 Years of Undefeated Success — crafting excellence in every weld. At Weldaura, we’ve mastered the art of transforming metal into elegant gates, railings, and staircases that define luxury, strength, and timeless design.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact-us?topic=brochure" className="btn btn-light">
                Request our brochure
              </Link>
              <Link href="/portfolio" className="btn btn-line-dark">
                See our work
              </Link>
            </div>
          </div>

          <div className="md:col-span-5">
            <Link href={`/property/${heroProduct.slug}`} className="group block" aria-label={`${heroProduct.title}, view details`}>
              <div className="plate relative aspect-[4/5] w-full overflow-hidden bg-ink-3">
                <Photo src={IMAGES.heroGate} alt="latest metal gates" priority sizes="(min-width: 768px) 40vw, 100vw" className="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              </div>
            </Link>
            <p className="mt-3 text-sm text-arc/65">Tap or drag across this section. It throws sparks.</p>
          </div>
        </div>
      </section>

      {/* WHY WELDAURA */}
      <section className="bg-paper py-24 md:py-32">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <h2 className="display-lg text-balance">Why Weldaura is the perfect brand for you</h2>
            <p className="mt-6 max-w-[50ch] text-ink/75">
              Because Weldaura turns metal into art — delivering designer gates, railings, staircases, and pergolas with premium craftsmanship, innovative design, and flawless finishing for elegant, lasting impressions.
            </p>
            <TemperLine className="mt-10 w-40" />
          </div>
          <ul className="lg:col-span-7">
            {WHY.map((w) => (
              <li key={w.title} className="group relative border-t border-line py-6 last:border-b md:grid md:grid-cols-[minmax(0,15rem)_1fr] md:gap-8">
                <span aria-hidden="true" className="temper-bg absolute left-0 top-[-1px] h-[3px] w-0 transition-all duration-500 ease-out group-hover:w-full" />
                <h3 className="display-md">{w.title}</h3>
                <p className="mt-2 text-ink/70 md:mt-1">{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PRODUCT RANGE */}
      <section className="bg-paper-2 py-24 md:py-32">
        <div className="wrap">
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <h2 className="display-lg text-balance md:col-span-7">Our Metal Product Range: Luxury Partitions, Gates &amp; Staircases</h2>
            <p className="max-w-[48ch] text-ink/75 md:col-span-5">
              We offer luxury metal partitions, designer gates and custom staircases, crafted with precision and premium finishes. Built for modern architecture with a perfect balance of style and durability.
            </p>
          </div>
          <div className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-12">
            {PRODUCTS.map((p, i) => (
              <div key={p.slug} className={`${SPANS[i]} ${i % 2 === 1 ? "md:mt-16" : ""}`}>
                <ProductCard product={p} ratio={RATIOS[i]} sizes={SIZES[i]} />
              </div>
            ))}
          </div>
          <div className="mt-16">
            <Link href="/portfolio" className="btn btn-dark">
              View the full portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* ARTWORK + FORGED IN STEEL */}
      <section className="on-dark bg-ink py-24 text-arc md:py-32">
        <div className="wrap grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <h2 className="display-lg text-balance">Why every gate becomes an artwork</h2>
            <p className="mt-6 max-w-[48ch] text-lg text-arc/75">
              Where artistry meets engineering — crafting designer metal gates that embody timeless elegance and strength.
            </p>
            <h3 className="display-md mt-14">Your Vision, Forged in Steel</h3>
            <p className="mt-3 max-w-[48ch] text-arc/75">
              Timeless, durable, and refined — our metal creations balance modern design with environmental responsibility.
            </p>
            <Link href="/contact-us?topic=brochure" className="btn btn-light mt-10">
              Request our brochure
            </Link>
          </div>
          <div className="lg:col-span-6">
            <div className="plate relative aspect-[5/4] w-full overflow-hidden bg-ink-3">
              <Photo src={PRODUCTS[2].image} alt={PRODUCTS[2].alt} sizes="(min-width: 1024px) 50vw, 100vw" />
            </div>
          </div>
        </div>
      </section>

      {/* BEST PRACTICES */}
      <section className="bg-paper py-24 md:py-32">
        <div className="wrap">
          <div className="max-w-3xl">
            <h2 className="display-lg">We follow Best practices</h2>
            <p className="mt-6 max-w-[52ch] text-ink/75">
              We adhere to the highest industry standards, ensuring precision, durability, and flawless finishing in every metal creation.
            </p>
          </div>
          <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
            {PRACTICES.map((p, i) => (
              <article key={p.title} className={i === 1 ? "md:mt-16" : ""}>
                <div className="plate relative aspect-[4/5] w-full overflow-hidden bg-paper-2">
                  <Photo src={p.image} alt={p.alt} sizes="(min-width: 768px) 33vw, 100vw" />
                </div>
                <h3 className="display-md mt-6">{p.title}</h3>
                <p className="mt-2 max-w-[40ch] text-ink/75">{p.text}</p>
                <Link href={p.href} className="link-line mt-4 inline-block font-semibold">
                  Find more
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HIGH-END MATERIALS */}
      <section className="bg-paper-2 py-24 md:py-32">
        <div className="wrap grid gap-10 md:grid-cols-12 md:items-end">
          <h2 className="display-lg text-balance md:col-span-7">Only high-end quality materials</h2>
          <div className="md:col-span-5">
            <p className="max-w-[46ch] text-ink/75">
              We use premium-grade steel, aluminium, and designer finishes to ensure unmatched durability, precision, and timeless luxury.
            </p>
            <Link href="/contact-us?topic=brochure" className="btn btn-dark mt-8">
              Request our brochure
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-paper py-24 md:py-32">
        <div className="wrap">
          <h2 className="display-lg">Testimonials</h2>
          <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-0">
            {TESTIMONIALS.map((t, i) => (
              <figure key={t.name} className={`md:px-8 ${i > 0 ? "md:border-l md:border-line" : "md:pl-0"}`}>
                <blockquote className="text-xl leading-snug text-balance">{t.quote}</blockquote>
                <figcaption className="mt-6">
                  <span className="display-sm block">{t.name}</span>
                  <span className="text-ink/65">{t.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* BRANDS */}
      <section aria-label="Brands" className="border-y border-line bg-paper py-12">
        <BrandMarquee />
      </section>

      <CtaBand />

      {/* FAQ */}
      <section className="bg-paper py-24 md:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <h2 className="display-lg">Expert FAQ</h2>
            <p className="mt-4 max-w-[34ch] text-ink/75">Everything You Need to Know About Weldaura Designs</p>
            <p className="mt-8 text-ink/75">
              Still have a question?{" "}
              <a href={SITE.whatsapp} className="link-line font-semibold">
                Ask us on WhatsApp
              </a>
              .
            </p>
          </div>
          <div className="lg:col-span-8">
            <Faq items={HOME_FAQS} />
          </div>
        </div>
      </section>
    </>
  );
}
