import { useEffect, useRef, useState } from "react";
import { whatsapp, type Idioma } from "../config";
import type { Textos } from "../textos/pt";
import { fora } from "./fora";

interface Turnstile {
  render: (caixa: HTMLElement, opcoes: Record<string, unknown>) => string;
  remove: (id: string) => void;
}
declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

// O script do Turnstile só é baixado quando alguém pede o WhatsApp.
let carregando: Promise<void> | null = null;
const carregarTurnstile = () => {
  if (window.turnstile) return Promise.resolve();
  carregando ??= new Promise<void>((pronto, falhou) => {
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.onload = () => pronto();
    script.onerror = () => {
      carregando = null;
      script.remove();
      falhou(new Error("Turnstile não carregou"));
    };
    document.head.appendChild(script);
  });
  return carregando;
};

type Estado = "fechado" | "verificando" | "pronto" | "erro";

interface Props {
  t: Textos["contato"]["whatsapp"];
  mensagem: string;
  idioma: Idioma;
}

const Whatsapp = ({ t, mensagem, idioma }: Props) => {
  const [estado, setEstado] = useState<Estado>("fechado");
  const [link, setLink] = useState("");
  const caixa = useRef<HTMLDivElement>(null);
  const texto = useRef(mensagem);
  texto.current = mensagem;

  // Mudou a mensagem? O link pronto fica velho: volta ao botão.
  const [mensagemDoLink, setMensagemDoLink] = useState(mensagem);
  if (mensagem !== mensagemDoLink) {
    setMensagemDoLink(mensagem);
    if (estado === "pronto") setEstado("fechado");
  }

  useEffect(() => {
    if (estado !== "verificando") return;
    let ativo = true;
    let widget: string | null = null;

    carregarTurnstile()
      .then(() => {
        if (!ativo || !caixa.current || !window.turnstile) return;
        widget = window.turnstile.render(caixa.current, {
          sitekey: whatsapp.chaveSite,
          action: "whatsapp",
          theme: document.documentElement.dataset.tema === "escuro" ? "dark" : "light",
          language: idioma === "pt" ? "pt-br" : "en",
          callback: async (token: string) => {
            try {
              const r = await fetch(whatsapp.servico, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ token, texto: texto.current }),
              });
              const dados = await r.json();
              if (!r.ok || typeof dados.url !== "string" || !dados.url.startsWith("https://wa.me/")) throw new Error();
              if (ativo) {
                setLink(dados.url);
                setEstado("pronto");
              }
            } catch {
              if (ativo) setEstado("erro");
            }
          },
          "error-callback": () => {
            if (ativo) setEstado("erro");
          },
        });
      })
      .catch(() => {
        if (ativo) setEstado("erro");
      });

    return () => {
      ativo = false;
      if (widget && window.turnstile) window.turnstile.remove(widget);
    };
  }, [estado, idioma]);

  if (!whatsapp.servico || !whatsapp.chaveSite) return null;

  return (
    <div className="whatsapp" aria-live="polite">
      {estado === "fechado" && (
        <button type="button" className="botao vazado" onClick={() => setEstado("verificando")}>{t.botao}</button>
      )}
      {estado === "verificando" && (
        <div className="verificacao">
          <p className="discreto">{t.verificar}</p>
          <div ref={caixa} />
        </div>
      )}
      {estado === "pronto" && (
        <a className="botao zap" href={link} {...fora}>{t.abrir}</a>
      )}
      {estado === "erro" && (
        <div className="verificacao">
          <p role="alert">{t.erro}</p>
          <button type="button" className="botao vazado" onClick={() => setEstado("verificando")}>{t.tentar}</button>
        </div>
      )}
    </div>
  );
};

export default Whatsapp;
