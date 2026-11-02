import Image from "next/image";
import { BRANDS } from "@/lib/data";

export default function BrandMarquee() {
  const row = (hidden: boolean) =>
    BRANDS.map((b) => (
      <li key={`${b.file}-${hidden}`} className="mx-10 flex shrink-0 items-center md:mx-16">
        <Image
          src={b.src}
          alt={hidden ? "" : `${b.name} logo`}
          width={180}
          height={72}
          className="h-12 w-auto opacity-60 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0 md:h-14"
        />
      </li>
    ));

  return (
    <div className="marquee overflow-hidden" role="group" aria-label="Brands we build with">
      <ul className="marquee-track items-center">
        {row(false)}
        {/* second copy makes the loop seamless; hidden from assistive tech */}
        <li aria-hidden="true" className="contents">
          <ul className="contents">{row(true)}</ul>
        </li>
      </ul>
    </div>
  );
}
