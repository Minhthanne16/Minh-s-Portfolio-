import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const project = fileURLToPath(new URL("../", import.meta.url));
const root = path.resolve(project, process.argv[2] || ".");
const port = Number(process.env.PORT || 4173);
const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
};
// Serve only public files, including a project-path preview for GitHub Pages.
const publicFiles = new Set([
  "index.html",
  "styles.css",
  "script.js",
  "theme.js",
  "assets/favicon.svg",
  "404.html",
]);
createServer(async (req, res) => {
  try {
    let pathname = decodeURIComponent(
      new URL(req.url, "http://localhost").pathname,
    );
    const prefix = "/Minh-s-Portfolio-";
    if (pathname === prefix) {
      res.writeHead(302, { Location: `${prefix}/` }).end();
      return;
    }
    if (pathname.startsWith(`${prefix}/`))
      pathname = pathname.slice(prefix.length);
    const file = pathname === "/" ? "index.html" : pathname.slice(1);
    if (!publicFiles.has(file)) {
      res.writeHead(404).end("Not found");
      return;
    }
    const body = await readFile(path.join(root, file));
    res.writeHead(200, {
      "Content-Type": mime[path.extname(file)] || "application/octet-stream",
      "Cache-Control": "no-store",
    });
    res.end(body);
  } catch {
    res.writeHead(404).end("Not found");
  }
}).listen(port, "127.0.0.1", () =>
  console.log(`Portfolio: http://127.0.0.1:${port}`),
);
