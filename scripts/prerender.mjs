import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { resolve, dirname } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");

const { default: server } = await import(join(root, "dist/server/server.js"));

const routes = [
  "/",
  "/about",
  "/services",
  "/clinic",
  "/conferences",
  "/contact",
  "/learn",
  "/symptoms",
  "/treatment",
];

for (const route of routes) {
  const request = new Request(`http://localhost${route}`);
  const response = await server.fetch(request, {}, {});
  const html = await response.text();

  if (route === "/") {
    writeFileSync(join(root, "dist/client/index.html"), html);
  } else {
    const dir = join(root, "dist/client", route);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "index.html"), html);
  }

  console.log(`  pre-rendered ${route}`);
}

console.log("Pre-render complete.");
