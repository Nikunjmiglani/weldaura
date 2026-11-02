import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import PageHero from "@/components/PageHero";
import Photo from "@/components/Photo";
import RichText from "@/components/RichText";
import { SERVICES, SERVICE_FAQS, SERVICE_FEATURES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Aluminium profile gates, designer metal staircases, partitions, MS and SS railings, facades, gates and terrace gazebos. Weldaura's qualified team handles every detail from design to installation.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Services" crumbs={[{ label: "Services" }]} />

      <section className="bg-paper pb-24 md:pb-32">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <h2 className="display-lg text-balance">Our qualified team will take care of every detail of your project</h2>
            <p className="mt-6 max-w-[50ch] text-ink/75">
              <RichText text="At **Weldaura**, our **qualified and experienced team** ensures every detail of your project is handled with **precision, care, and creativity**. From concept design to final installation, we focus on **flawless execution, premium finishing, and timely delivery**. Whether it’s a **custom gate, designer railing, modern staircase, or luxury pergola**, our experts work closely with you to bring your vision to life — with **perfection in every weld, polish, and joint**." />
            </p>
            <Link href="/contact-us" className="btn btn-dark mt-8">
              Talk to an expert
            </Link>
          </div>
          <ul className="lg:col-span-7">
            {SERVICES.map((s) => (
              <li key={s.name} className="group relative border-t border-line last:border-b">
                <span aria-hidden="true" className="temper-bg absolute left-0 top-[-1px] h-[3px] w-0 transition-all duration-500 ease-out group-hover:w-full" />
                <Link href={`/contact-us?product=${encodeURIComponent(s.name)}`} className="block py-6 md:grid md:grid-cols-[minmax(0,16rem)_1fr] md:gap-8">
                  <h3 className="display-md">{s.name}</h3>
                  <p className="mt-2 text-ink/70 md:mt-1">{s.text}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper-2 py-24 md:py-32">
        <div className="wrap grid gap-20">
          {SERVICE_FEATURES.map((f, i) => (
            <article key={f.title} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
              <div className={`lg:col-span-7 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="plate relative aspect-[4/3] w-full overflow-hidden bg-paper">
                  <Photo src={f.image} alt={f.alt} sizes="(min-width: 1024px) 58vw, 100vw" />
                </div>
              </div>
              <div className="lg:col-span-5">
                <p className="text-ink/65">{f.kicker}</p>
                <h2 className="display-lg mt-2 text-balance">{f.title}</h2>
                <p className="mt-5 max-w-[46ch] text-ink/75">{f.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-paper py-24 md:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="display-lg">Frequently asked questions</h2>
          </div>
          <div className="lg:col-span-8">
            <Faq items={SERVICE_FAQS} />
          </div>
        </div>
      </section>

      <CtaBand heading="Would you like to speak to an expert?" />
    </>
  );
}
