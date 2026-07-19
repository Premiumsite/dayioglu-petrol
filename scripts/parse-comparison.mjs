import fs from "fs";
import path from "path";

const src =
  "C:/Users/DESTİNA MİRA/.cursor/projects/c-Users-DEST-NA-M-RA-dayioglu-petrol/agent-tools/0e9dbb56-8744-4d42-bd61-4b93aad0a38e.txt";
const outDir = path.resolve("src/data");
fs.mkdirSync(outDir, { recursive: true });

const text = fs.readFileSync(src, "utf8");
const lines = text.split(/\r?\n/);
const tables = [];
let current = null;
let headers = null;
let mode = "po";

function slugify(s) {
  return s
    .toLowerCase()
    .replace(/ı/g, "i")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

for (const raw of lines) {
  const line = raw.trim();
  if (line.includes("Texol Chemical")) {
    mode = "texol";
  }
  if (line.startsWith("### ")) {
    const title = line.replace(/^###\s+/, "").trim();
    current = {
      id: slugify(title),
      title: title.includes("Texol") ? "Texol Chemical yüksek performans" : title,
      brand: mode === "texol" || title.includes("Texol") ? "texol" : "petrol-ofisi",
      columns: [],
      rows: [],
    };
    tables.push(current);
    headers = null;
    continue;
  }
  if (!current || !line.startsWith("|")) continue;
  const cells = line.split("|").slice(1, -1).map((c) => c.trim());
  if (cells.every((c) => /^-+$/.test(c.replace(/\s/g, "")))) continue;
  if (!headers) {
    headers = cells;
    current.columns = headers;
    continue;
  }
  while (cells.length < headers.length) cells.push("");
  const row = {};
  headers.forEach((h, idx) => {
    row[h] = (cells[idx] || "").replace(/\u00a0/g, " ").trim();
  });
  if (cells[0]) current.rows.push(row);
}

const cleaned = tables.filter((t) => t.rows.length > 0);
fs.writeFileSync(
  path.join(outDir, "comparison-tables.json"),
  JSON.stringify(cleaned, null, 2),
);
console.log(
  "tables",
  cleaned.length,
  "rows",
  cleaned.reduce((a, t) => a + t.rows.length, 0),
);
cleaned.forEach((t) => console.log("-", t.brand, t.id, t.rows.length));
