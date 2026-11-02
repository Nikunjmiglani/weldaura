import Image from "next/image";
import Link from "next/link";
import { IMAGES, NAV, SITE } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="on-dark bg-ink text-arc">
      <div aria-hidden="true" className="temper-bg h-[3px]" />
      <div className="wrap grid gap-14 py-20 md:grid-cols-12">
        <div className="md:col-span-5">
          <Image src={IMAGES.logo} alt="Weldaura" width={176} height={56} className="h-12 w-auto brightness-0 invert" />
          <p className="mt-6 max-w-[40ch] text-arc/70">
            Designer metal gates, railings, staircases, partitions and pergolas, fabricated in Pitampura, Delhi for homes and projects across Delhi NCR.
          </p>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {SITE.socials.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-arc/80 underline decoration-arc/30 underline-offset-4 hover:text-arc hover:decoration-straw">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
          <p className="display-sm text-straw">Explore</p>
          <ul className="mt-5 grid gap-2">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-arc/80 hover:text-arc">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="display-sm text-straw">Visit or call</p>
          <address className="mt-5 grid gap-3 not-italic text-arc/80">
            <span>{SITE.address.full}</span>
            <span>
              {SITE.phones.map((p, i) => (
                <span key={p.tel}>
                  {i > 0 && " / "}
                  <a href={`tel:${p.tel}`} className="hover:text-arc">
                    {p.label}
                  </a>
                </span>
              ))}
            </span>
            <a href={`mailto:${SITE.email}`} className="hover:text-arc">
              {SITE.email}
            </a>
          </address>
        </div>
      </div>
      <div className="border-t border-arc/15">
        <div className="wrap flex flex-col gap-2 py-6 text-sm text-arc/60 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} Weldaura - All rights reserved</p>
          <a href="#top" className="hover:text-arc">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
