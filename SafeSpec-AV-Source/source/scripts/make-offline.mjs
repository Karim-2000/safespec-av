// Convert the production Vite build to one browser-openable file.
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../", import.meta.url));
const dist = path.join(root, "dist");
let html = readFileSync(path.join(dist, "index.html"), "utf8");
html = html.replace(/<script\b[^>]*src="([^"]+)"[^>]*><\/script>/g, (_, src) => {
  const js = readFileSync(path.resolve(dist, src), "utf8");
  return '<script type="module">' + js.replace(/<\/script/gi, '<\\/script') + '</script>';
});
html = html.replace(/<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g, (_, src) => {
  const css = readFileSync(path.resolve(dist, src), "utf8");
  return '<style>' + css.replace(/<\/style/gi, '<\\/style') + '</style>';
});
const favicon = readFileSync(path.join(dist, "favicon.svg")).toString("base64");
html = html.replace(/href="[^"]*favicon\.svg"/, 'href="data:image/svg+xml;base64,' + favicon + '"');
if (/<script\b[^>]*src=|<link\b[^>]*rel="(?:stylesheet|modulepreload)"/i.test(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ""))) throw new Error("External asset tags remain");
// Preserve bundled font license in the self-contained distribution.
const fontLicense = readFileSync(path.join(root, "node_modules/@fontsource/inter/LICENSE"), "utf8");
html = html.replace("</head>", "<!-- Inter font license:\n" + fontLicense.replace(/--/g, "- -") + "\n-->\n</head>");
writeFileSync(path.join(root, "SafeSpec-AV-Offline.html"), html);
console.log("Created SafeSpec-AV-Offline.html");
