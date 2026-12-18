import type { ReactNode } from "react";
import { links, rotas, type Idioma, type Pagina } from "../config";
import type { Textos } from "../textos/pt";
import BotaoTema from "./BotaoTema";
import Contato from "./Contato";
import { fora } from "./fora";

interface Props {
  t: Textos;
  idioma: Idioma;
  pagina: Pagina;
  produto?: string | null;
  limparProduto?: () => void;
  children: ReactNode;
}

// Cabeçalho, contato e rodapé, iguais em todas as páginas.
const Moldura = ({ t, idioma, pagina, produto = null, limparProduto = () => {}, children }: Props) => {
  const inicio = rotas[idioma].inicio;
  const ancora = (id: string) => (pagina === "inicio" ? `#${id}` : `${inicio}#${id}`);
  const outro: Idioma = idioma === "pt" ? "en" : "pt";

  return (
    <>
      <a className="pular" href="#conteudo">{t.pular}</a>

      <header id="topo" className="faixa cabecalho">
        <a className="logo" href={pagina === "inicio" ? "#topo" : inicio}>alanlisboa<span>.pro</span></a>
        <nav aria-label={t.menu.rotulo}>
          <a href={ancora("ia")}>{t.menu.ia}</a>
          <a href={ancora("frentes")}>{t.menu.frentes}</a>
          <a href={ancora("solucoes")}>{t.menu.solucoes}</a>
          <a href={rotas[idioma].perfil} aria-current={pagina === "perfil" ? "page" : undefined}>{t.menu.perfil}</a>
          <a href="#contato">{t.menu.contato}</a>
        </nav>
        <div className="ferramentas">
          <a className="idioma" href={rotas[outro][pagina]} lang={outro} hrefLang={outro} aria-label={t.trocarIdioma.rotulo} title={t.trocarIdioma.rotulo}>
            {t.trocarIdioma.sigla}
          </a>
          <BotaoTema rotulo={t.tema} />
        </div>
      </header>

      <main id="conteudo">{children}</main>

      <footer className="fundo-superficie">
        <div className="faixa rodape">
          <Contato t={t.contato} idioma={idioma} produto={produto} limparProduto={limparProduto} />
          <div className="assinatura">
            <span>São José do Rio Preto, SP</span>
            <div>
              <a className="link" href={links.linkedin} {...fora}>LinkedIn</a>
              <a className="link" href={links.github} {...fora}>GitHub</a>
              <a className="link" href={links.x} {...fora}>X</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Moldura;
