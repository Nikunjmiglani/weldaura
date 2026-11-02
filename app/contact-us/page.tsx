import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import { SITE } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact us",
  description:
    "Get in touch with Weldaura for designer metal gates, custom staircases and pergolas. Visit our Pitampura office, call 99107 17120 or send an enquiry for design options and a detailed project quote.",
  alternates: { canonical: "/contact-us" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact us"
        crumbs={[{ label: "Contact us" }]}
        intro="Whether you’re planning a designer metal gate, a custom staircase, or a modern pergola, our expert team is ready to turn your ideas into reality. Visit our office, call, or drop us a message — we’ll respond promptly with expert guidance, design options, and a detailed project quote."
      />

      <section className="bg-paper pb-24 md:pb-32">
        <div className="wrap grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="display-md mb-8">Send us your details</h2>
            <ContactForm />
          </div>

          <aside className="lg:col-span-5" aria-label="Contact details">
            <dl className="grid gap-10">
              <div className="border-t border-line pt-6">
                <dt className="display-sm">Call</dt>
                <dd className="mt-2 text-ink/70">Call to our numbers for instant support</dd>
                <dd className="mt-2 text-xl font-semibold">
                  {SITE.phones.map((p, i) => (
                    <span key={p.tel}>
                      {i > 0 && " / "}
                      <a href={`tel:${p.tel}`} className="link-line">
                        {p.label}
                      </a>
                    </span>
                  ))}
                </dd>
              </div>
              <div className="border-t border-line pt-6">
                <dt className="display-sm">Email</dt>
                <dd className="mt-2 text-ink/70">Email us for any sales or support enquiry</dd>
                <dd className="mt-2 text-xl font-semibold">
                  <a href={`mailto:${SITE.email}`} className="link-line">
                    {SITE.email}
                  </a>
                </dd>
              </div>
              <div className="border-t border-line pt-6">
                <dt className="display-sm">Address</dt>
                <dd className="mt-2 max-w-[34ch] text-lg">{SITE.address.full}</dd>
                <dd className="mt-4">
                  <a href={SITE.address.directions} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
                    Find directions
                  </a>
                </dd>
              </div>
              <div className="border-t border-line pt-6">
                <dt className="display-sm">WhatsApp</dt>
                <dd className="mt-2 text-ink/70">Send photos of your site or a reference design.</dd>
                <dd className="mt-4">
                  <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                    Chat on WhatsApp
                  </a>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>
    </>
  );
}
