"use client";

import { useEffect, useRef, useState } from "react";

/** The tempering-colour rule. Draws itself from left to right when it scrolls into view. */
export default function TemperLine({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return <div ref={ref} aria-hidden="true" className={`temper-line ${on ? "is-on" : ""} ${className}`} />;
}
