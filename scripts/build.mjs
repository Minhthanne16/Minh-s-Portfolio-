import { mkdir, copyFile, readFile, access } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = path.join(root, "dist");
const files = [
  "index.html",
  "styles.css",
  "script.js",
  "theme.js",
  "assets/favicon.svg",
];
const html = await readFile(path.join(root, "index.html"), "utf8");
for (const [, url] of html.matchAll(/(?:href|src)="([^"#][^"]*)"/g)) {
  if (/^https?:/.test(url)) continue;
  await access(path.join(root, url));
}
for (const file of files) {
  const destination = path.join(output, file);
  await mkdir(path.dirname(destination), { recursive: true });
  await copyFile(path.join(root, file), destination);
}
await copyFile(path.join(root, "index.html"), path.join(output, "404.html"));
await import("node:fs/promises").then((fs) =>
  fs.writeFile(path.join(output, ".nojekyll"), ""),
);
console.log(
  `Built ${files.length} static files + 404.html and .nojekyll in dist/`,
);
