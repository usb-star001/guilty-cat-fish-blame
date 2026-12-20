// Caught Red-Handed: The Guilty Cat — entry program.
// The entry image lives beside this file as artwork.jpg (1024x1024 JPEG);
// this program writes it to /output/entry.png for the scorer and judge.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const image = readFileSync(join(here, "artwork.jpg"));

// Fail loudly instead of shipping an entry the scorer would mark invalid:
// the rules require a whole PNG or JPEG of at most 1 MiB (1,048,576 bytes)
// and at most 1024x1024 pixels.
const MAX_BYTES = 1_048_576;
if (image.length > MAX_BYTES) {
  throw new Error(`artwork.jpg is ${image.length} bytes, over the 1 MiB cap`);
}
const isJpeg = image[0] === 0xff && image[1] === 0xd8;
const isPng =
  image[0] === 0x89 && image[1] === 0x50 && image[2] === 0x4e && image[3] === 0x47;
if (!isJpeg && !isPng) {
  throw new Error("artwork.jpg is neither JPEG nor PNG (magic bytes mismatch)");
}
// JPEG dimensions from the SOF0/SOF2 segment, so an oversized image fails here too.
if (isJpeg) {
  let i = 2;
  let width = 0;
  let height = 0;
  while (i < image.length - 9) {
    if (image[i] !== 0xff) break;
    const marker = image[i + 1];
    if (marker === 0xc0 || marker === 0xc2) {
      height = (image[i + 5] << 8) | image[i + 6];
      width = (image[i + 7] << 8) | image[i + 8];
      break;
    }
    i += 2 + ((image[i + 2] << 8) | image[i + 3]);
  }
  if (width > 1024 || height > 1024) {
    throw new Error(`artwork.jpg is ${width}x${height}, over the 1024x1024 cap`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.png", image);
console.log(`entry.png written: ${image.length} bytes`);
