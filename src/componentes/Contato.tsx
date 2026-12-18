import { useState } from "react";
import { links, whatsapp, type Idioma } from "../config";
import type { Textos } from "../textos/pt";
import Whatsapp from "./Whatsapp";

interface Props {
  t: Textos["contato"];
  idioma: Idioma;
  produto: string | null;
  limparProduto: () => void;
}

const Contato = ({ t, idioma, produto, limparProduto }: Props) => {
  const [pedido, setPedido] = useState(0);
  const [destino, setDestino] = useState(0);

  const mensagem = produto ? t.mensagemProduto(produto) : t.mensagem(t.pedidos[pedido].frase, t.destinos[destino].frase);
  const assunto = produto ? t.assuntoProduto(produto) : t.assunto;
  const mailto = `mailto:${links.email}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(mensagem)}`;

  const grupo = (titulo: string, itens: { rotulo: string }[], atual: number, escolher: (i: number) => void) => (
    <div className="grupo">
      <span className="discreto">{titulo}</span>
      <div role="group" aria-label={titulo} className="opcoes">
        {itens.map((item, i) => (
          <button
            key={item.rotulo}
            type="button"
            className="opcao"
            aria-pressed={!produto && atual === i}
            onClick={() => {
              escolher(i);
              limparProduto();
            }}
          >
            {item.rotulo}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <section id="contato" className="contato">
      <div className="contato-texto">
        <h2>{t.titulo}</h2>
        <p>{whatsapp.servico && whatsapp.chaveSite ? t.textoComWhatsapp : t.texto}</p>
        <a className="email" href={`mailto:${links.email}`}>{links.email}</a>
      </div>
      <div className="contato-painel">
        {grupo(t.quero, t.pedidos, pedido, setPedido)}
        {grupo(t.para, t.destinos, destino, setDestino)}
        <p className="mensagem" aria-live="polite">{mensagem}</p>
        <div className="botoes">
          <a className="botao" href={mailto}>{t.enviar}</a>
          <Whatsapp t={t.whatsapp} mensagem={mensagem} idioma={idioma} />
        </div>
      </div>
    </section>
  );
};

export default Contato;
