import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import Counter from "@/components/Counter";
import PageHero from "@/components/PageHero";
import Photo from "@/components/Photo";
import RichText from "@/components/RichText";
import { IMAGES, STATS, VALUES } from "@/lib/data";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Weldaura is a designer metal fabrication brand based in Pitampura, Delhi, founded by Sandeep Kumar and Anuj Gupta. Premium gates, grills, railings, staircases, gazebos and pergolas.",
  alternates: { canonical: "/about-us" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero title="About us" crumbs={[{ label: "About us" }]} />

      <section className="bg-paper pb-24 md:pb-32">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="display-lg text-balance">Crafting metal into art for over 15 years</h2>
            <div className="mt-8 grid max-w-[62ch] gap-5 text-ink/80">
              <p>
                <RichText text="Welcome to **Weldaura**, an established name in **designer metal fabrication**, where **art meets engineering** to create timeless metal masterpieces. Based in **Pitampura, Delhi**, we specialize in designing and fabricating **premium metal gates, grills, railings, staircases, gazebos, and pergolas** that combine **luxury, durability, and fine craftsmanship**." />
              </p>
              <p>
                <RichText text="Founded by **Sandeep Kumar** and **Anuj Gupta**, Weldaura was built on a shared vision — to redefine how modern India experiences **architectural metal design**. From elegant **main gates for villas** to **custom steel staircases and outdoor structures**, every project reflects our passion for **design innovation, superior material quality, and on-time delivery**." />
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="plate relative aspect-[4/5] w-full overflow-hidden bg-paper-2">
              <Photo src={IMAGES.practiceOnTime} alt="on time metal fabricator delhi" sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="on-dark bg-ink py-20 text-arc md:py-24">
        <div className="wrap">
          <dl className="grid grid-cols-2 gap-y-12 md:grid-cols-4">
            {STATS.map((s, i) => (
              <div key={s.label} className={`flex flex-col-reverse px-0 md:px-8 ${i > 0 ? "md:border-l md:border-arc/15" : "md:pl-0"}`}>
                <dt className="mt-2 text-arc/70">{s.label}</dt>
                <dd className="display-xl text-straw">
                  <Counter to={s.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-paper py-24 md:py-32">
        <div className="wrap">
          <h2 className="display-lg">Our values</h2>
          <div className="mt-14">
            {VALUES.map((v) => (
              <article key={v.title} className="group relative grid gap-4 border-t border-line py-10 last:border-b md:grid-cols-12 md:gap-8">
                <span aria-hidden="true" className="temper-bg absolute left-0 top-[-1px] h-[3px] w-0 transition-all duration-500 ease-out group-hover:w-full" />
                <h3 className="display-md text-balance md:col-span-5">{v.title}</h3>
                <p className="max-w-[60ch] text-ink/75 md:col-span-7">{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand heading="Would you like to speak to an expert?" />
    </>
  );
}
