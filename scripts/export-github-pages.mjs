import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";


const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "site-dist");
const clientAssets = path.join(root, "dist/client/assets");

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

const worker = (await import(path.join(root, "dist/server/index.js"))).default;
const pending = [];
const executionContext = {
  passThroughOnException() {},
  waitUntil(promise) {
    pending.push(Promise.resolve(promise));
  },
};

const response = await worker.fetch(
  new Request("https://dreamomni3.example/"),
  {},
  executionContext,
);

if (!response.ok) {
  throw new Error(`Static render failed with status ${response.status}`);
}

let html = await response.text();
const cssFiles = (await readdir(clientAssets)).filter((name) => name.endsWith(".css"));
const css = (await Promise.all(cssFiles.map((name) => readFile(path.join(clientAssets, name), "utf8")))).join("\n");

html = html
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
  .replace(/<link\b[^>]*rel="(?:stylesheet|modulepreload)"[^>]*>/gi, "")
  .replace(/<link\b[^>]*href="\/assets\/[^\"]+\.js"[^>]*>/gi, "")
  .replace(/\b(src|href)="\/(?!\/)/g, '$1="./')
  .replace("</head>", `<style>${css}</style></head>`);

await writeFile(path.join(output, "index.html"), html);
await writeFile(path.join(output, ".nojekyll"), "");

const publicAssets = [
  "DreamOmni3_TPAMI.pdf",
  "favicon.svg",
  "media/scribble-vs-binary-mask.svg",
  "qualitative",
  "showcase",
];

for (const asset of publicAssets) {
  const source = path.join(root, "public", asset);
  const destination = path.join(output, asset);
  await mkdir(path.dirname(destination), { recursive: true });
  await cp(source, destination, { recursive: true });
}

await Promise.allSettled(pending);
console.log(`GitHub Pages bundle created at ${output}`);
