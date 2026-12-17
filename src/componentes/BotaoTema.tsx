const alternar = () => {
  const raiz = document.documentElement;
  const novo = raiz.dataset.tema === "escuro" ? "claro" : "escuro";
  raiz.dataset.tema = novo;
  try {
    localStorage.setItem("tema", novo);
  } catch {
    // sem armazenamento, o tema vale só para esta visita
  }
};

const traco = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const BotaoTema = ({ rotulo }: { rotulo: string }) => (
  <button type="button" className="botao-tema" onClick={alternar} aria-label={rotulo} title={rotulo}>
    <svg className="icone-lua" aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" {...traco}>
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
    </svg>
    <svg className="icone-sol" aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" {...traco}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  </button>
);

export default BotaoTema;
