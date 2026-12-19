import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const dist = join(root, "dist");
const indexPath = join(dist, "index.html");

if (!existsSync(indexPath)) {
  throw new Error("dist/index.html 不存在，请先运行 npm run build");
}

const html = readFileSync(indexPath, "utf8");
const requiredMarkers = [
  "人生信条：雾都回响",
  "id=\"game-root\"",
  "id=\"sequence-select\"",
  "id=\"weapon-select\"",
  "id=\"relic-school-select\"",
  "id=\"event-panel\"",
  "id=\"node-panel\"",
  "id=\"safehouse-panel\"",
  "id=\"end-panel\"",
  "id=\"mobile-controls\"",
  "type=\"module\"",
];
for (const marker of requiredMarkers) {
  if (!html.includes(marker)) throw new Error(`构建产物缺少标记：${marker}`);
}

const assets = readdirSync(join(dist, "assets"));
if (!assets.some((name) => name.endsWith(".js"))) throw new Error("构建产物缺少 JavaScript bundle");
if (!assets.some((name) => name.endsWith(".css"))) throw new Error("构建产物缺少 CSS bundle");

console.log(`QA smoke passed: ${assets.length} assets, interactive shell markers present.`);
