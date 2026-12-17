// Gera um index.html por página e idioma, com o conteúdo já pronto,
// para buscadores e leitores sem JavaScript.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { paginas } from "../.ssr/entrada-servidor.js";

const site = "https://alanlisboa.pro";
const modelo = readFileSync("docs/index.html", "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

for (const { caminho, codigo, seo, versoes, html } of paginas) {
  const cabeca = `<title>${esc(seo.titulo)}</title>
  <meta name="description" content="${esc(seo.descricao)}" />
  <link rel="canonical" href="${site}${caminho}" />
  <link rel="alternate" hreflang="pt-BR" href="${site}${versoes.pt}" />
  <link rel="alternate" hreflang="en" href="${site}${versoes.en}" />
  <link rel="alternate" hreflang="x-default" href="${site}${versoes.pt}" />
  <meta property="og:locale" content="${codigo === "en" ? "en_US" : "pt_BR"}" />
  <meta property="og:url" content="${site}${caminho}" />
  <meta property="og:title" content="${esc(seo.titulo)}" />
  <meta property="og:description" content="${esc(seo.descricao)}" />
  <meta property="og:image" content="${site}/${codigo === "en" ? "share" : "compartilhar"}.png" />`;

  const trocas = [
    [/<html lang="[^"]*"/, `<html lang="${codigo}"`],
    [/<title>[^<]*<\/title>/, cabeca],
    [/<div id="root"><\/div>/, `<div id="root">${html}</div>`],
  ];
  let pagina = modelo;
  for (const [de, para] of trocas) {
    if (!de.test(pagina)) throw new Error(`Não achei ${de} em docs/index.html`);
    pagina = pagina.replace(de, () => para);
  }
  mkdirSync(`docs${caminho}`, { recursive: true });
  writeFileSync(`docs${caminho}index.html`, pagina);
}

const urls = paginas.map((p) => `  <url><loc>${site}${p.caminho}</loc></url>`).join("\n");
writeFileSync("docs/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
rmSync(".ssr", { recursive: true });
