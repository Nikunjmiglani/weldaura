"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Work } from "@/lib/data";

const CATS = ["All", "Gates", "Staircases", "Pergolas", "Partitions"] as const;
type Cat = (typeof CATS)[number];
const RATIOS = ["aspect-[4/5]", "aspect-square", "aspect-[4/3]"];

export default function Gallery({ works }: { works: Work[] }) {
  const [cat, setCat] = useState<Cat>("All");
  const [active, setActive] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const list = useMemo(() => (cat === "All" ? works : works.filter((w) => w.category === cat)), [cat, works]);
  const present = useMemo(() => CATS.filter((c) => c === "All" || works.some((w) => w.category === c)), [works]);

  const close = useCallback(() => {
    setActive(null);
    opener.current?.focus();
  }, []);
  const step = useCallback(
    (dir: 1 | -1) => setActive((i) => (i === null ? i : (i + dir + list.length) % list.length)),
    [list.length],
  );

  useEffect(() => {
    if (active === null) return;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close, step]);

  const current = active !== null ? list[active] : null;

  return (
    <div>
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
        {present.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
            className={`h-11 px-5 font-medium transition-colors ${
              cat === c ? "bg-ink text-arc" : "text-ink shadow-[inset_0_0_0_1.5px_rgba(14,18,22,0.3)] hover:shadow-[inset_0_0_0_1.5px_var(--color-ink)]"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <ul key={cat} className="mt-10 columns-1 gap-6 sm:columns-2 lg:columns-3">
        {list.map((w, i) => (
          <li key={w.src} className="fade-in mb-6 break-inside-avoid" style={{ animationDelay: `${i * 60}ms` }}>
            <button
              type="button"
              onClick={(e) => {
                opener.current = e.currentTarget;
                setActive(i);
              }}
              className="group block w-full text-left"
              aria-label={`View larger: ${w.title}`}
            >
              <span className={`plate relative block w-full overflow-hidden bg-paper-2 ${RATIOS[i % RATIOS.length]}`}>
                <Image
                  src={w.src}
                  alt={w.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
              </span>
              <span className="mt-3 flex items-baseline justify-between gap-4">
                <span className="display-sm">{w.title}</span>
                <span className="text-sm text-ink/65">{w.category}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          className="on-dark fixed inset-0 z-[60] flex flex-col bg-ink/95 text-arc backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="flex items-center justify-between px-5 py-4 md:px-10">
            <p className="display-sm">{current.title}</p>
            <button ref={closeBtn} type="button" onClick={close} className="h-11 px-4 font-medium shadow-[inset_0_0_0_1.5px_rgba(248,251,255,0.45)] hover:shadow-[inset_0_0_0_1.5px_var(--color-arc)]">
              Close
            </button>
          </div>
          <div className="relative mx-5 mb-2 min-h-0 flex-1 md:mx-10" onClick={(e) => e.target === e.currentTarget && close()}>
            <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" priority />
          </div>
          <div className="flex items-center justify-between px-5 py-4 md:px-10">
            <button type="button" onClick={() => step(-1)} className="h-11 px-4 font-medium shadow-[inset_0_0_0_1.5px_rgba(248,251,255,0.45)] hover:shadow-[inset_0_0_0_1.5px_var(--color-arc)]">
              Previous
            </button>
            <p className="text-sm text-arc/70" aria-live="polite">
              {(active ?? 0) + 1} of {list.length}
            </p>
            <button type="button" onClick={() => step(1)} className="h-11 px-4 font-medium shadow-[inset_0_0_0_1.5px_rgba(248,251,255,0.45)] hover:shadow-[inset_0_0_0_1.5px_var(--color-arc)]">
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
