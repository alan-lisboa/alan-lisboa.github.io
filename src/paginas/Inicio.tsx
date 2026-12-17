import { useState } from "react";
import { produtos, rotas, type Idioma } from "../config";
import type { Textos } from "../textos/pt";
import { fora } from "../componentes/fora";
import { IlustracaoIA, iconesRotina, ilustracoes } from "../componentes/Ilustracoes";
import LogoLisboaLabs from "../componentes/LogoLisboaLabs";
import Moldura from "../componentes/Moldura";

const cartoes = ["madruga", "bulb", "eventos", "freshpos"] as const;
const rotina = Object.keys(iconesRotina) as (keyof typeof iconesRotina)[];

const Inicio = ({ t, idioma }: { t: Textos; idioma: Idioma }) => {
  const [produto, setProduto] = useState<string | null>(null);
  const perfil = rotas[idioma].perfil;
  const { aperto } = produtos;

  return (
    <Moldura t={t} idioma={idioma} pagina="inicio" produto={produto} limparProduto={() => setProduto(null)}>
      <section className="faixa abertura">
        <div className="abertura-texto">
          <h1>{t.abertura.titulo}</h1>
          <p>{t.abertura.texto}</p>
          <div className="botoes">
            <a className="botao" href="#contato">{t.abertura.falar}</a>
            <a className="botao vazado" href="#solucoes">{t.abertura.solucoes}</a>
          </div>
        </div>
        <img
          src="/alan-960.jpg"
          srcSet="/alan-480.webp 480w, /alan-960.webp 960w"
          sizes="(max-width: 1120px) min(420px, 90vw), 420px"
          width={960}
          height={1056}
          alt={t.abertura.retrato}
        />
      </section>

      <section id="ia" className="fundo-superficie">
        <div className="faixa secao">
          <div className="ia">
            <IlustracaoIA sigla={t.menu.ia} />
            <div className="ia-texto">
              <h2>{t.ia.titulo}</h2>
              {t.ia.paragrafos.map((p) => <p key={p}>{p}</p>)}
              <a className="link" href={perfil}>{t.ia.resultados}</a>
            </div>
          </div>
          <div className="usos">
            {t.ia.usos.map((uso) => (
              <div key={uso.titulo}>
                <h3>{uso.titulo}</h3>
                <p>{uso.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="frentes" className="faixa secao">
        <div className="titulo-com-link">
          <h2>{t.frentes.titulo}</h2>
          <a className="link" href={perfil}>{t.frentes.link}</a>
        </div>
        <div className="frentes">
          <article className="labs">
            <h3><LogoLisboaLabs /></h3>
            <div>
              <p>{t.frentes.labs.texto}</p>
              <a className="botao" href="#contato">{t.frentes.labs.botao}</a>
            </div>
          </article>
          <div className="frentes-lado">
            <article className="pixeon">
              <h3>Pixeon</h3>
              <div><strong>{t.frentes.pixeon.papel}</strong><p>{t.frentes.pixeon.texto}</p></div>
            </article>
            <article className="q3">
              <h3>Q3 Tecnologia</h3>
              <div><strong>{t.frentes.q3.papel}</strong><p>{t.frentes.q3.texto}</p></div>
            </article>
          </div>
        </div>
      </section>

      <section id="solucoes" className="faixa solucoes">
        <h2>{t.solucoes.titulo}</h2>
        <article className="aperto">
          <div className="aperto-texto">
            <h3>{aperto.nome}</h3>
            <div>
              <p>{t.solucoes.aperto}</p>
              <div className="aperto-acao">
                {aperto.mostrarLink && <a className="botao" href={aperto.link} {...fora}>{t.solucoes.conhecer} {aperto.nome}</a>}
                {aperto.fechado && <span>{t.solucoes.fechado}</span>}
              </div>
            </div>
          </div>
          <ul>
            {rotina.map((item) => <li key={item}>{iconesRotina[item]}<span>{t.solucoes.rotina[item]}</span></li>)}
            <li className="mais">{t.solucoes.rotinaMais}</li>
          </ul>
        </article>
        <div className="grade">
          {cartoes.map((id) => {
            const p = produtos[id];
            const { texto, tecnologia } = t.solucoes.cartoes[id];
            return (
              <article key={id}>
                {ilustracoes[id]}
                <div className="cartao-texto">
                  <h3>{p.nome}</h3>
                  <p>{texto}</p>
                  {tecnologia && <span className="discreto">{tecnologia}</span>}
                  {(p.mostrarLink || p.fechado) && (
                    <div className="cartao-acao">
                      {p.mostrarLink && <a className="botao" href={p.link} {...fora}>{t.solucoes.conhecer} {p.nome}</a>}
                      {p.fechado && <span className="discreto">{t.solucoes.fechado}</span>}
                    </div>
                  )}
                  {p.sobConsulta && (
                    <a className="link" href="#contato" onClick={() => setProduto(p.nome)} aria-label={`${t.solucoes.sobConsulta}: ${p.nome}`}>
                      {t.solucoes.sobConsulta}
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </Moldura>
  );
};

export default Inicio;
