import Link from "next/link";
import { SITE } from "@/lib/data";

export default function CtaBand({
  heading = "Talk to our experts for personalized solutions",
  text = "Get personalized assistance from our design experts specializing in premium metal fabrication, custom gates, and architectural detailing.",
}: {
  heading?: string;
  text?: string;
}) {
  return (
    <section className="on-dark bg-ink text-arc">
      <div aria-hidden="true" className="temper-bg h-[3px]" />
      <div className="wrap grid gap-10 py-20 md:grid-cols-12 md:items-end md:py-28">
        <div className="md:col-span-8">
          <h2 className="display-lg text-balance">{heading}</h2>
          <p className="mt-6 max-w-[56ch] text-lg text-arc/75">{text}</p>
        </div>
        <div className="grid gap-3 md:col-span-4">
          <Link href="/contact-us" className="btn btn-light">
            Request a consultation
          </Link>
          <a href={`tel:${SITE.phones[0].tel}`} className="btn btn-line-dark">
            Call {SITE.phones[0].label}
          </a>
        </div>
      </div>
    </section>
  );
}
