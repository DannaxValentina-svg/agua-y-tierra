// Folds the static export in `dist-export/` into ONE self-contained HTML
// file that opens with a double click, with no internet and no server.
//
// - Images and fonts become `data:` URLs, wherever their path appears (the
//   HTML, the React payload inlined in it, the stylesheets).
// - Scripts are inlined. Turbopack identifies each chunk by the `src` of
//   the <script> that ran it (`document.currentScript`), so each inlined
//   chunk is handed a stand-in that reports its original path: the runtime
//   then marks that path as loaded and never tries to fetch it. A marker
//   <script> of a non-JavaScript type keeps React from requesting it too.
// - Stylesheets are inlined as <style>. Their original <link> stays, with
//   `disabled` (so the browser never requests it), because React and the
//   Turbopack runtime look stylesheets up by that `href`.
//
// Run with `npm run build:offline`.

import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { join, extname, relative, sep } from "node:path";

const EXPORT_DIR = "dist-export";
const OUT_DIR = "dist-offline";
const OUT_FILE = join(OUT_DIR, "El_agua_rio_abajo.html");

const MIME = {
  ".woff2": "font/woff2",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

// How every Turbopack chunk (except the runtime) names the script running it.
const CURRENT_SCRIPT = '"object"==typeof document?document.currentScript:void 0';

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

const fromExport = (urlPath) => join(EXPORT_DIR, ...urlPath.split("/").filter(Boolean));
const toUrlPath = (file) => "/" + relative(EXPORT_DIR, file).split(sep).join("/");
const dataUrl = (mime, buffer) => `data:${mime};base64,${buffer.toString("base64")}`;
const replaceAll = (text, map) => {
  // Longest paths first, so no path is replaced inside a longer one.
  for (const [from, to] of [...map].sort((a, b) => b[0].length - a[0].length)) {
    text = text.split(from).join(to);
  }
  return text;
};
// Keep inlined code from closing its own <script>/<style> element early.
const safeInline = (code) => code.replace(/<\/(script|style)/gi, "<\\/$1").replace(/<!--/g, "<\\!--");

// 1. Images and fonts become data URLs.
const binaries = new Map();
for (const file of walk(EXPORT_DIR)) {
  const path = toUrlPath(file);
  const mime = MIME[extname(file)];
  if (mime && (path.startsWith("/_next/static/media/") || path.startsWith("/images/"))) {
    binaries.set(path, dataUrl(mime, readFileSync(file)));
  }
}

let html = readFileSync(join(EXPORT_DIR, "index.html"), "utf8");

// 2. Stylesheets: inline them (fonts resolved), keep the <link> disabled.
html = html.replace(/<link rel="stylesheet" href="([^"]+\.css)"([^>]*)\/?>/g, (_tag, href, rest) => {
  let css = readFileSync(fromExport(href), "utf8");
  css = css.replace(/url\((["']?)\.\.\/media\/([^)"']+)\1\)/g, (match, _q, name) => {
    const url = binaries.get(`/_next/static/media/${name}`);
    return url ? `url(${url})` : match;
  });
  return `<style>${safeInline(css)}</style><link rel="stylesheet" href="${href}"${rest} disabled/>`;
});

// 3. Scripts: inline them, each telling the runtime its original path.
html = html.replace(/<script src="([^"]+\.js)"([^>]*)><\/script>/g, (_tag, src, attrs) => {
  if (/noModule/i.test(attrs)) return ""; // legacy-browser polyfills: not needed
  let js = readFileSync(fromExport(src), "utf8");
  js = js.split(CURRENT_SCRIPT).join(`{getAttribute:function(){return ${JSON.stringify(src)}}}`);
  // React dedupes client chunks by looking for `script[async][src=…]`; a
  // script of a non-JavaScript type matches that lookup and is never fetched.
  return `<script>${safeInline(js)}</script><script type="text/x-inlined" async="" src="${src}"></script>`;
});

// 4. Preloads only duplicate what is now inline; the favicon goes inline too.
html = html.replace(/<link rel="preload"[^>]*>/g, "");
html = html.replace(/(\/favicon\.ico)\?[^"\\]*/g, "$1");
binaries.set("/favicon.ico", dataUrl(MIME[".ico"], readFileSync(join(EXPORT_DIR, "favicon.ico"))));

// 5. Images, fonts and the favicon, wherever their path appears.
html = replaceAll(html, binaries);

// Paths to chunks may stay (they are now known as loaded); anything else
// still pointing at a local file would fail without a server.
const leftovers = [
  ...new Set(
    // Only paths to files (with an extension): the runtime's code also
    // carries bare prefixes such as "/_next/image" that it never fetches here.
    (html.match(/\/(?:_next|images)\/[^"'\\)\s<>]+\.[a-z0-9]+/gi) ?? []).filter(
      (p) => !p.startsWith("/_next/static/chunks/"),
    ),
  ),
];
if (leftovers.length) {
  console.error("Paths left unresolved:", leftovers);
  process.exit(1);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, html);
console.log(`${OUT_FILE}: ${(Buffer.byteLength(html) / 1024 / 1024).toFixed(1)} MB`);
