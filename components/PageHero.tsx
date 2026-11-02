import Link from "next/link";
import TemperLine from "./TemperLine";

export default function PageHero({
  title,
  crumbs,
  intro,
}: {
  title: string;
  crumbs: { label: string; href?: string }[];
  intro?: string;
}) {
  return (
    <section className="bg-paper pb-14 pt-14 md:pb-16 md:pt-20">
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="text-sm text-ink/70">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="link-line">
                Home
              </Link>
            </li>
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-2">
                <span aria-hidden="true">/</span>
                {c.href && i < crumbs.length - 1 ? (
                  <Link href={c.href} className="link-line">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page">{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="display-xl mt-6 max-w-5xl text-balance">{title}</h1>
        {intro && <p className="mt-6 max-w-[58ch] text-lg text-ink/75">{intro}</p>}
        <TemperLine className="mt-10 w-full max-w-sm" />
      </div>
    </section>
  );
}
