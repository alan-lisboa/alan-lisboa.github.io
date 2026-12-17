import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { rotas } from "./config";
import { en } from "./textos/en";
import { pt } from "./textos/pt";

const textos = { pt, en };

export const paginas = (["pt", "en"] as const).flatMap((idioma) =>
  (["inicio", "perfil"] as const).map((pagina) => ({
    caminho: rotas[idioma][pagina],
    codigo: textos[idioma].codigo,
    seo: textos[idioma].seo[pagina],
    versoes: { pt: rotas.pt[pagina], en: rotas.en[pagina] },
    html: renderToString(<StrictMode><App caminho={rotas[idioma][pagina]} /></StrictMode>),
  })),
);
