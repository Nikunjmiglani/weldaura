import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import Gallery from "@/components/Gallery";
import PageHero from "@/components/PageHero";
import { WORKS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore Weldaura's bespoke collection of designer metal gates, railings, staircases, partitions and pergolas, each crafted with precision, creativity and architectural excellence.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        title="Portfolio"
        crumbs={[{ label: "Portfolio" }]}
        intro="Explore Weldaura’s bespoke collection of designer metal gates, railings, staircases, and pergolas — each crafted with precision, creativity, and architectural excellence."
      />

      <section className="bg-paper pb-24 md:pb-32">
        <div className="wrap">
          <h2 className="display-lg max-w-3xl text-balance">Timeless Designs, Perfectly Crafted by Weldaura</h2>
          <div className="mt-10">
            <Gallery works={WORKS} />
          </div>
          <div className="mt-24 max-w-3xl">
            <h2 className="display-md">Where Craftsmanship Meets Lasting Elegance</h2>
            <p className="mt-3 max-w-[54ch] text-ink/75">
              Our portfolio reflects Weldaura’s commitment to luxury, durability, and design innovation — transforming every space into a masterpiece of metal artistry.
            </p>
          </div>
        </div>
      </section>

      <CtaBand heading="Would you like to speak to an expert?" />
    </>
  );
}
