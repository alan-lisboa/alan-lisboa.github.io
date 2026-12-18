// Links e situação dos produtos. Os textos ficam em src/textos (pt.ts e en.ts).
export const links = {
  email: "alan.lisboa@outlook.com",
  linkedin: "https://www.linkedin.com/in/alanlisboa/",
  github: "https://github.com/alan-lisboa",
  x: "https://x.com/alanlisboa",
};

// Botão de WhatsApp: aparece só com os dois campos preenchidos. Ver worker/README.md.
export const whatsapp = {
  servico: "https://alanlisboa-whatsapp.alan-lisboa.workers.dev", // endereço do Cloudflare Worker, ex.: https://alanlisboa-whatsapp.SEU-USUARIO.workers.dev
  chaveSite: "0x4AAAAAAG2WdJt72xe136C6", // chave do site do widget Turnstile
};

export type IdProduto = "aperto" | "madruga" | "bulb" | "eventos" | "freshpos";

interface Produto {
  nome: string;
  link?: string;
  mostrarLink?: boolean; // mostra o botão "Conhecer"
  fechado?: boolean; // mostra "Ainda não aberto ao público"
  sobConsulta?: boolean;
}

export const produtos: Record<IdProduto, Produto> = {
  aperto: { nome: "Aperto", link: "https://aperto.com.br", mostrarLink: true, fechado: true },
  madruga: { nome: "Madruga", link: "https://madruga.website", mostrarLink: true, fechado: true },
  bulb: { nome: "BULB Reports", sobConsulta: true },
  eventos: { nome: "Eventos", sobConsulta: true },
  freshpos: { nome: "Fresh POS", sobConsulta: true },
};

export type Idioma = "pt" | "en";
export type Pagina = "inicio" | "perfil";

export const rotas: Record<Idioma, Record<Pagina, string>> = {
  pt: { inicio: "/", perfil: "/perfil/" },
  en: { inicio: "/en/", perfil: "/en/profile/" },
};

export const lerRota = (caminho: string): { idioma: Idioma; pagina: Pagina } => {
  const limpo = caminho.replace(/index\.html$/, "").replace(/\/?$/, "/");
  for (const idioma of ["pt", "en"] as const)
    for (const pagina of ["inicio", "perfil"] as const)
      if (rotas[idioma][pagina] === limpo) return { idioma, pagina };
  return { idioma: "pt", pagina: "inicio" };
};
