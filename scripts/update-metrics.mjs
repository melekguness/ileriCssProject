import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const SOURCE = "https://avesis.samsun.edu.tr/ertugrul.cam/basarilar";
const TARGET = fileURLToPath(new URL("../assets/data/metrics.json", import.meta.url));

const LABELS = {
  "Yayın": ["totals", "publications"],
  "Yayın (WoS)": ["wos", "publications"],
  "Yayın (Scopus)": ["scopus", "publications"],
  "Atıf (Scopus)": ["scopus", "citations"],
  "H-İndeks (Scopus)": ["scopus", "hIndex"],
  "Atıf (Scholar)": ["scholar", "citations"],
  "H-İndeks (Scholar)": ["scholar", "hIndex"],
  "Atıf (TrDizin)": ["trdizin", "citations"],
  "H-İndeks (TrDizin)": ["trdizin", "hIndex"],
  "Atıf (Diğer Toplam)": ["other", "citations"],
  "Proje": ["totals", "projects"],
  "Tez Danışmanlığı": ["totals", "theses"],
  "Açık Erişim": ["totals", "openAccess"]
};

const CRITICAL = [
  ["scopus", "citations"],
  ["scopus", "hIndex"],
  ["scholar", "citations"],
  ["scholar", "hIndex"]
];

const isGood = (v) => typeof v === "number" && Number.isFinite(v) && v > 0;

function parse(html) {
  const tokens = html
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]*>/g, "|")
    .split("|")
    .map((s) => s.replace(/\s+/g, " ").trim())
    .filter(Boolean);
  const out = {};
  tokens.forEach((tok, i) => {
    const target = LABELS[tok];
    const raw = tokens[i + 1];
    if (!target || !/^\d[\d.]*$/.test(raw || "")) return;
    const [group, field] = target;
    (out[group] = out[group] || {})[field] = Number(raw.replace(/\./g, ""));
  });
  return out;
}

async function main() {
  const res = await fetch(SOURCE, {
    headers: {
      "User-Agent": "Mozilla/5.0 (compatible; metrics-updater)",
      "Accept": "text/html,application/xhtml+xml",
      "Accept-Language": "tr-TR,tr;q=0.9"
    }
  });
  if (!res.ok) throw new Error(`AVESİS yanıtı başarısız: ${res.status}`);
  const fresh = parse(await res.text());

  const missing = CRITICAL.filter(([g, f]) => !isGood(fresh[g]?.[f])).map(([g, f]) => `${g}.${f}`);
  if (missing.length) {
    console.error(`Kritik alanlar eksik veya geçersiz, dosya korundu: ${missing.join(", ")}`);
    process.exit(1);
  }

  const current = JSON.parse(await readFile(TARGET, "utf8"));
  const next = structuredClone(current);
  for (const [group, fields] of Object.entries(fresh)) {
    for (const [field, value] of Object.entries(fields)) {
      if (!isGood(value)) continue;
      next[group] = next[group] || {};
      next[group][field] = value;
    }
  }

  const before = JSON.stringify(current);
  const after = JSON.stringify(next);
  if (before === after) {
    console.log("Değişiklik yok.");
    return;
  }
  await writeFile(TARGET, JSON.stringify(next, null, 2) + "\n", "utf8");
  console.log("metrics.json güncellendi.");
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
