import { links, type Idioma } from "../config";
import type { Textos } from "../textos/pt";
import { fora } from "../componentes/fora";
import Moldura from "../componentes/Moldura";

const Perfil = ({ t, idioma }: { t: Textos; idioma: Idioma }) => {
  const p = t.perfil;
  return (
    <Moldura t={t} idioma={idioma} pagina="perfil">
      <section className="faixa perfil-abertura">
        <h1>{p.titulo}</h1>
        <div className="perfil-resumo">
          {p.paragrafos.map((texto) => <p key={texto}>{texto}</p>)}
          <div className="botoes">
            <a className="botao" href={links.linkedin} {...fora}>{p.linkedin}</a>
            <a className="botao vazado" href="#contato">{t.abertura.falar}</a>
          </div>
        </div>
      </section>

      <section className="fundo-superficie">
        <div className="faixa secao">
          <div className="titulo-com-link">
            <h2>{p.resultadosTitulo}</h2>
            <span className="discreto">{p.resultadosNota}</span>
          </div>
          <ul className="resultados">
            {p.resultados.map((r) => <li key={r.texto}><strong>{r.numero}</strong> <span>{r.texto}</span></li>)}
          </ul>
        </div>
      </section>

      <section className="faixa secao">
        <h2>{p.trajetoriaTitulo}</h2>
        <ol className="trajetoria">
          {p.trajetoria.map((e) => (
            <li key={e.empresa}>
              <span className="discreto">{e.periodo}</span>
              <div><h3>{e.empresa}</h3><strong>{e.papel}</strong></div>
              <p>{e.texto}</p>
            </li>
          ))}
        </ol>
        <div className="usos">
          <div><h3>{p.certificacoesTitulo}</h3><ul>{p.certificacoes.map((c) => <li key={c}>{c}</li>)}</ul></div>
          <div><h3>{p.formacaoTitulo}</h3><p>{p.formacao}</p></div>
          <div><h3>{p.idiomasTitulo}</h3><p>{p.idiomas}</p></div>
        </div>
      </section>
    </Moldura>
  );
};

export default Perfil;
