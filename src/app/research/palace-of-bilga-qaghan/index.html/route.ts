import english from "../../../../../messages/en.json";
import { PALACE_PATH } from "@/content/palace";
import { translatedLocales } from "@/i18n/locales";
import { languageRedirectScript } from "@/lib/language-redirect";
import { BASE_PATH, SITE_NAME, absoluteUrl } from "@/lib/site";

// The address without a language, https://turkicblue.org/research/palace-of-bilga-qaghan/, written
// as a real page (200, not the 404 page that other language-less addresses get), because it is the
// address people share. It forwards to the page in the visitor's language; its canonical link is
// the English page. The links are for browsers without JavaScript.
export const dynamic = "force-static";

const escape = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

export function GET() {
  const p = english.Palace;
  const title = `${p.metaTitle} – ${SITE_NAME}`;
  const links = translatedLocales
    .map((code) => `<link rel="alternate" hreflang="${code}" href="${absoluteUrl(code, PALACE_PATH)}">`)
    .join("\n");
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title>
<meta name="description" content="${escape(p.metaDescription)}">
<link rel="canonical" href="${absoluteUrl("en", PALACE_PATH)}">
${links}
<link rel="alternate" hreflang="x-default" href="${absoluteUrl("en", PALACE_PATH)}">
<link rel="icon" href="${BASE_PATH}/icon.svg" type="image/svg+xml">
<meta name="theme-color" content="#04121b">
<script>${languageRedirectScript()}</script>
<noscript><meta http-equiv="refresh" content="0; url=${BASE_PATH}/en${PALACE_PATH}/"></noscript>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#04121b;color:#f2f7f8;font:17px/1.6 system-ui,sans-serif;text-align:center;padding:24px}a{color:#3bd1c2;margin:0 .5em}h1{font-weight:300}</style>
</head>
<body>
<main>
<h1>${escape(p.title)}</h1>
<p>${escape(p.lede)}</p>
<p>${translatedLocales.map((code) => `<a href="${BASE_PATH}/${code}${PALACE_PATH}/" hreflang="${code}">${code === "tr" ? "Türkçe" : "English"}</a>`).join("")}</p>
</main>
</body>
</html>
`;
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
