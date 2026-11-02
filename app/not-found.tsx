import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-paper py-32">
      <div className="wrap">
        <h1 className="display-xl">This page isn’t here</h1>
        <p className="mt-6 max-w-[48ch] text-lg text-ink/75">The link may be old or mistyped. Head back to the homepage or browse our work.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-dark">
            Go to homepage
          </Link>
          <Link href="/portfolio" className="btn btn-line">
            See the portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
