/**
 * Turns the original images from Supabase Storage into small WebP files (several widths each) in
 * public/images/site and writes their sizes to src/content/images.json, which <SiteImage> reads.
 * Run it after adding an image: `node scripts/optimize-images.mjs <file name>...`
 * SVGs are copied as they are.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const SOURCE = "https://ciqudcfzwxfviystcwqj.supabase.co/storage/v1/object/public/site/images";
const OUT = "public/images/site";
const MANIFEST = "src/content/images.json";
const WIDTHS = [480, 828, 1200, 1600, 2000];
/** Images always shown in one shape are cut to it here, so nobody downloads pixels that stay hidden. */
const CROP = {
  "OaHXqp7XgnMy3p8x2AKR1r78zQ.png": 584 / 660, // project card
};

const sizes = JSON.parse(await readFile(MANIFEST, "utf8").catch(() => "{}"));
await mkdir(OUT, { recursive: true });

for (const file of process.argv.slice(2)) {
  const res = await fetch(`${SOURCE}/${file}`);
  if (!res.ok) throw new Error(`${file}: HTTP ${res.status}`);
  const input = Buffer.from(await res.arrayBuffer());
  const [id, ext] = file.split(".");
  if (ext === "svg") {
    await writeFile(`${OUT}/${file}`, input);
    continue;
  }
  let img = sharp(input).rotate();
  let { width, height } = await sharp(input).metadata();
  if (CROP[file]) {
    width = Math.round(height * CROP[file]);
    img = sharp(await img.resize(width, height, { fit: "cover" }).png().toBuffer());
  }
  const max = Math.min(width, WIDTHS.at(-1));
  const widths = [...WIDTHS.filter((w) => w < max * 0.9), max];
  for (const w of widths) await img.clone().resize(w).webp({ quality: 80, effort: 6 }).toFile(`${OUT}/${id}-${w}.webp`);
  sizes[id] = { width, height, widths };
}

const sorted = Object.fromEntries(Object.entries(sizes).sort(([a], [b]) => a.localeCompare(b)));
await writeFile(MANIFEST, `{\n${Object.entries(sorted).map(([k, v]) => `  "${k}": ${JSON.stringify(v)}`).join(",\n")}\n}\n`);
