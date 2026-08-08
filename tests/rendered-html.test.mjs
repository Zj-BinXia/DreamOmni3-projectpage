import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the DreamOmni3 project page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>DreamOmni3 — Scribble-based Editing and Generation<\/title>/i);
  assert.match(html, /DreamOmni3Bench/);
  assert.match(html, /Editing Results/);
  assert.match(html, /Generation Results/);
  assert.match(html, /Beyond Traditional Binary-mask Inpainting/);
  assert.match(html, /@article\{xia2025dreamomni3/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape/i);
});

test("all declared example assets exist", async () => {
  const dataFiles = [
    new URL("../app/qualitative-data.ts", import.meta.url),
    new URL("../app/showcase-data.ts", import.meta.url),
  ];
  const source = (await Promise.all(dataFiles.map((file) => readFile(file, "utf8")))).join("\n");
  const assetPaths = [...source.matchAll(/["`]\/(qualitative|showcase)\/[^"`$]+\.webp["`]/g)]
    .map((match) => match[0].slice(2, -1));

  assert.ok(assetPaths.length > 0);
  await Promise.all(assetPaths.map((asset) => access(new URL(`../public/${asset}`, import.meta.url))));
});
