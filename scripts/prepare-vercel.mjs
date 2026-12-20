import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist-dmf-next");

fs.mkdirSync(output, { recursive: true });

for (const file of ["legal.html", "admin.html"]) {
  const source = path.join(root, file);
  if (fs.existsSync(source)) fs.copyFileSync(source, path.join(output, file));
}

const trangchuSource = path.join(root, "trangchu");
const trangchuOutput = path.join(output, "trangchu");
if (fs.existsSync(trangchuSource)) {
  fs.cpSync(trangchuSource, trangchuOutput, { recursive: true, force: true });
}

console.log("Vercel static assets prepared in", output);
