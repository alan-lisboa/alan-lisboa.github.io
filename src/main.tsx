import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "@fontsource-variable/figtree/wght.css";
import "./estilos.css";
import App from "./App";

const raiz = document.getElementById("root")!;
const app = <StrictMode><App caminho={window.location.pathname} /></StrictMode>;

// No site publicado o HTML já vem pronto (scripts/gerar-html.mjs); no "npm run dev" ele é criado aqui.
if (raiz.firstElementChild) hydrateRoot(raiz, app);
else createRoot(raiz).render(app);
