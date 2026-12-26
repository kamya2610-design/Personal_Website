import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

// Encodes the full-res stills in ./film-posters into the responsive WebP files
// the film page serves. Run with `node scripts/build-film-posters.ts` after
// adding or replacing a still (needs libwebp's `cwebp` CLI).
const SOURCE_DIR = "./film-posters";
const PUBLIC_DIR = "./public/film";
const WIDTHS = [800, 1280, 1920]; // keep in sync with POSTER_WIDTHS in src/film/films.ts
const WEBP_QUALITY = 78;

fs.mkdirSync(PUBLIC_DIR, { recursive: true });

for (const file of fs.readdirSync(SOURCE_DIR)) {
  if (!/\.(png|jpe?g)$/i.test(file)) continue;

  for (const width of WIDTHS) {
    const dest = path.join(PUBLIC_DIR, `${path.parse(file).name}-${width}.webp`);
    const args = ["-quiet", "-m", "6", "-sharp_yuv", "-q", String(WEBP_QUALITY), "-resize", String(width), "0"];
    execFileSync("cwebp", [...args, path.join(SOURCE_DIR, file), "-o", dest]);
    console.log(`${dest} ${Math.round(fs.statSync(dest).size / 1024)}KB`);
  }
}
