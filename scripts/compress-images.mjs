import sharp from "sharp";
import { readdir, readFile, writeFile, stat } from "fs/promises";
import { join } from "path";

const dirs = ["public/images/photographers", "public/images/media"];

for (const dir of dirs) {
  const files = await readdir(dir);

  for (const file of files) {
    if (!file.match(/\.(jpg|jpeg|png)$/i)) continue;

    const filePath = join(dir, file);
    const info = await stat(filePath);

    if (info.size < 500 * 1024) continue;

    const sizeMB = (info.size / 1024 / 1024).toFixed(1);

    try {
      const inputBuffer = await readFile(filePath);
      const outputBuffer = await sharp(inputBuffer)
        .resize(800, 800, { fit: "inside", withoutEnlargement: true })
        .jpeg({ quality: 80 })
        .toBuffer();

      await writeFile(filePath, outputBuffer);
      const newSizeKB = (outputBuffer.length / 1024).toFixed(0);
      console.log(`${file}: ${sizeMB}MB -> ${newSizeKB}KB`);
    } catch (e) {
      console.error(`Erreur ${file}:`, e.message);
    }
  }
}

console.log("\nCompression terminee !");
