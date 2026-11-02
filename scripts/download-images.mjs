// Downloads every image the site uses from the old WordPress site into /public/images.
// Run once from a machine with normal internet access:  npm run images
// Then set NEXT_PUBLIC_IMG_BASE=/images so the new site is fully self-hosted.
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const BASE = "https://weldaura.com/wp-content/uploads/2025/11";
const FILES = [
  "logo-weldaura.png",
  "cropped-weldaura_site-icon-270x270.webp",
  "designer-metal-gate-manufacturar.webp",
  "3d-metal-designer-wall-partitions.jpg",
  "letast-pargola-design.jpg",
  "ms-designer-staircase.jpg",
  "modern-main-gate-design.jpg",
  "designer-steel-staircase.webp",
  "latest-aluminium-profile-gates.jpg",
  "best-metal-manufacturar-delhi-weldaura.webp",
  "famous-metal-manufacturar-delhi-weldaura.webp",
  "top-metal-manufacturar-delhi-weldaura.webp",
  "1.png",
  "2.png",
  "3.png",
  "4.png",
  "5.png",
];

const outDir = path.join(process.cwd(), "public", "images");
await mkdir(outDir, { recursive: true });

let failed = 0;
for (const file of FILES) {
  try {
    const res = await fetch(`${BASE}/${file}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await writeFile(path.join(outDir, file), Buffer.from(await res.arrayBuffer()));
    console.log("saved", file);
  } catch (err) {
    failed += 1;
    console.error("FAILED", file, String(err));
  }
}
console.log(failed ? `${failed} file(s) failed` : "All images saved to public/images");
process.exit(failed ? 1 : 0);
