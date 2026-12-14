
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const BASE =
  "https://weldaura.com/wp-content/uploads/2025/11";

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

let failed = [];

for (const file of FILES) {
  const original = `${BASE}/${file}`;

  try {
    console.log(`Searching archive: ${file}`);

    const api = new URL(
      "https://web.archive.org/cdx/search/cdx"
    );

    api.searchParams.set("url", original);
    api.searchParams.set("output", "json");
    api.searchParams.set("fl", "timestamp,original");
    api.searchParams.set("filter", "statuscode:200");
    api.searchParams.set("collapse", "digest");

    const response = await fetch(api, {
      signal: AbortSignal.timeout(30000),
    });

    if (!response.ok) {
      throw new Error(`Archive API HTTP ${response.status}`);
    }

    const rows = await response.json();

    if (!Array.isArray(rows) || rows.length < 2) {
      throw new Error("No archived capture found");
    }

    // Select the most recent available capture.
    const captures = rows.slice(1).sort((a, b) =>
      b[0].localeCompare(a[0])
    );

    let downloaded = false;

    for (const [timestamp, archivedUrl] of captures) {
      const archiveUrl =
        `https://web.archive.org/web/${timestamp}id_/${archivedUrl}`;

      const imageResponse = await fetch(archiveUrl, {
        signal: AbortSignal.timeout(30000),
      });

      if (!imageResponse.ok) continue;

      const buffer = Buffer.from(
        await imageResponse.arrayBuffer()
      );

      if (buffer.length < 100) continue;

      await writeFile(
        path.join(outDir, file),
        buffer
      );

      console.log(`RECOVERED ${file} (${timestamp})`);
      downloaded = true;
      break;
    }

    if (!downloaded) {
      throw new Error("All archived captures failed");
    }
  } catch (error) {
    failed.push(file);
    console.error(`FAILED ${file}:`, error.message);
  }

  // Avoid hammering the archive service.
  await new Promise(resolve => setTimeout(resolve, 1000));
}

console.log("\nRecovery complete.");
console.log(`Recovered: ${FILES.length - failed.length}/${FILES.length}`);
console.log("Failed:", failed);

process.exit(failed.length ? 1 : 0);
