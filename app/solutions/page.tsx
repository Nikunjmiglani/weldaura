import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import Photo from "@/components/Photo";
import RichText from "@/components/RichText";
import { SOLUTIONS, SOLUTION_PILLARS, getProduct } from "@/lib/data";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Why Weldaura is the right choice for metal fabrication in Delhi NCR: premium craftsmanship, custom designs, reliable execution. Explore gazebos, staircases, main gates and aluminium profile gates.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero title="Solutions" crumbs={[{ label: "Solutions" }]} />

      <section className="bg-paper pb-24 md:pb-32">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="display-lg text-balance">Why Weldaura Is the Best Choice for Metal Fabrication?</h2>
            <div className="mt-8 grid max-w-[60ch] gap-5 text-ink/80">
              <p>
                <RichText text="Weldaura stands out for its **premium craftsmanship, custom designs, and reliable execution**. With a blend of **modern technology and artistic detailing**, we create **designer gates, railings, staircases, and pergolas** that redefine durability and style." />
              </p>
              <p>
                <RichText text="Our expert team ensures **precision fabrication, timely delivery, and flawless finishing** — making every project a perfect balance of **strength, beauty, and functionality**. Trusted across **Delhi NCR**, Weldaura is not just a fabrication brand — it’s a **signature of design excellence and enduring quality**." />
              </p>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2 font-semibold">
              {["High-end materials", "Latest designs", "Turnkey delivery"].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span aria-hidden="true" className="temper-bg h-[3px] w-6" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <ul className="grid grid-cols-2 gap-x-8 gap-y-0 lg:col-span-6">
            {SOLUTION_PILLARS.map((p) => (
              <li key={p.title} className="border-t border-line py-7">
                <p className="text-ink/65">{p.tag}</p>
                <h3 className="display-md mt-1">{p.title}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper-2 py-24 md:py-32">
        <div className="wrap">
          <div className="max-w-3xl">
            <h2 className="display-lg text-balance">Discover our solutions for your new home</h2>
            <p className="mt-6 max-w-[54ch] text-ink/75">
              Where every gate, staircase, railing, and pergola is masterfully crafted to reflect luxury, strength, and timeless architectural elegance that inspires admiration.
            </p>
          </div>
          <div className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-2">
            {SOLUTIONS.map((s, i) => {
              const product = getProduct(s.product);
              if (!product) return null;
              return (
                <article key={s.title} className={i % 2 === 1 ? "md:mt-20" : ""}>
                  <Link href={`/property/${product.slug}`} className="group block" aria-label={`${s.title}, more details`}>
                    <div className="plate relative aspect-[4/3] w-full overflow-hidden bg-paper">
                      <Photo src={product.image} alt={product.alt} sizes="(min-width: 768px) 50vw, 100vw" className="transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
                    </div>
                  </Link>
                  <h3 className="display-md mt-5">{s.title}</h3>
                  <ul className="mt-3 grid gap-1 text-ink/75">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3">
                        <span aria-hidden="true" className="temper-bg mt-[0.8em] h-[3px] w-4 shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/property/${product.slug}`} className="link-line mt-5 inline-block font-semibold">
                    More details
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand heading="Would you like to speak to an expert?" />
    </>
  );
}
