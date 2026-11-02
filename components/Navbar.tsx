"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { IMAGES, MATERIALS, NAV, SITE } from "@/lib/data";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/85 backdrop-blur-md">
        <div className="wrap flex h-[72px] items-center justify-between gap-6">
          <Link href="/" aria-label="Weldaura home" className="shrink-0">
            <Image src={IMAGES.logo} alt="Weldaura" width={176} height={56} priority className="h-10 w-auto md:h-11" />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {NAV.map((item) => (
                <li key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`relative inline-block py-6 text-[0.95rem] font-medium transition-colors hover:text-ink ${
                      isActive(item.href) ? "text-ink" : "text-ink/70"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`temper-bg absolute bottom-4 left-0 h-[3px] transition-all duration-300 ${
                        isActive(item.href) ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                  {item.children && (
                    <div className="invisible absolute left-1/2 top-full w-60 -translate-x-1/2 border border-line bg-paper opacity-0 shadow-[0_24px_48px_-24px_rgba(14,18,22,0.35)] transition-opacity duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                      <Link href="/solutions" className="block px-5 py-3 font-semibold hover:bg-paper-2">
                        All Solutions
                      </Link>
                      <ul className="border-t border-line py-1">
                        {MATERIALS.map((m) => (
                          <li key={m.slug}>
                            <Link href={`/status/${m.slug}`} className="block px-5 py-2 text-[0.95rem] text-ink/75 hover:bg-paper-2 hover:text-ink">
                              {m.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a href={`tel:${SITE.phones[0].tel}`} className="btn btn-dark hidden h-11 px-5 text-[0.95rem] md:inline-flex">
              Call {SITE.phones[0].label}
            </a>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
              className="relative flex h-11 w-11 items-center justify-center lg:hidden"
            >
              <span aria-hidden="true" className="relative block h-4 w-6">
                <span className={`absolute left-0 h-[2px] w-full bg-ink transition-all duration-300 ${open ? "top-1/2 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 top-1/2 h-[2px] w-full -translate-y-1/2 bg-ink transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
                <span className={`absolute left-0 h-[2px] w-full bg-ink transition-all duration-300 ${open ? "top-1/2 -rotate-45" : "bottom-0"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu sits OUTSIDE <header>. The header's backdrop-blur makes it the
          positioning parent for `fixed` children, which collapsed the menu to 0 height. */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="on-dark fixed inset-x-0 top-[72px] z-[45] h-[calc(100dvh-72px)] overflow-y-auto bg-ink text-arc lg:hidden"
      >
        <nav aria-label="Mobile" className="wrap flex min-h-full flex-col justify-between py-10">
          <ul>
            {NAV.map((item) => (
              <li key={item.href} className="border-b border-arc/15">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`display-lg block py-4 ${isActive(item.href) ? "text-straw" : ""}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 grid gap-3">
            <a href={`tel:${SITE.phones[0].tel}`} className="btn btn-light">
              Call {SITE.phones[0].label}
            </a>
            <a href={SITE.whatsapp} className="btn btn-line-dark">
              Chat on WhatsApp
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}