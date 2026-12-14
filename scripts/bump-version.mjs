import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const target = fileURLToPath(new URL("../index.html", import.meta.url));
const now = new Date();
const pad = (n) => String(n).padStart(2, "0");
const version = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}${pad(now.getHours())}${pad(now.getMinutes())}`;

const pattern = /(\.(?:css|js))\?v=[\w-]+/g;
const html = await readFile(target, "utf8");

if (!pattern.test(html)) {
  console.log("Sürüm etiketi bulunamadı, değişiklik yapılmadı.");
} else {
  const next = html.replace(pattern, `$1?v=${version}`);
  if (next === html) {
    console.log(`Sürüm etiketi zaten güncel: ${version}`);
  } else {
    await writeFile(target, next, "utf8");
    console.log(`Sürüm etiketi güncellendi: ${version}`);
  }
}
