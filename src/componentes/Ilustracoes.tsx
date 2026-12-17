// Ilustrações do site. As cores vêm das variáveis de tema em src/estilos.css.
import type { ReactNode } from "react";

const quadro = (fundo: string, desenho: ReactNode, viewBox = "0 0 640 380") => (
  <svg className="ilustracao" aria-hidden="true" viewBox={viewBox} style={{ background: fundo }}>
    {desenho}
  </svg>
);

export const IlustracaoIA = ({ sigla }: { sigla: string }) =>
  quadro("var(--noite)", <><g fill="none" stroke="#EFF4F1" strokeOpacity="0.45" strokeWidth="3"><path d="M120 86C220 90 230 215 300 215M76 200C180 190 220 215 300 215M150 296C220 290 240 215 300 215M92 372C210 370 230 215 300 215"/><path d="M300 215C370 215 370 92 440 92M300 215C370 215 370 174 440 174M300 215C370 215 370 256 440 256M300 215C370 215 370 338 440 338"/></g><rect x="84" y="54" width="72" height="56" rx="10" fill="var(--frio)" transform="rotate(-16 120 82)"/><circle cx="76" cy="200" r="32" fill="var(--ambar)"/><rect x="112" y="270" width="82" height="44" rx="10" fill="#EFF4F1" transform="rotate(21 153 292)"/><path d="m92 336 36 62H56z" fill="var(--rosa)"/><circle cx="300" cy="215" r="58" fill="var(--ambar)"/><text x="300" y="233" textAnchor="middle" style={{ fontFamily: "var(--fonte-titulo)" }} fontSize="52" fontWeight="600" letterSpacing="-2" fill="#14302A">{sigla}</text><g><rect x="440" y="66" width="130" height="52" rx="12" fill="var(--frio)"/><rect x="440" y="148" width="130" height="52" rx="12" fill="var(--ambar)"/><rect x="440" y="230" width="130" height="52" rx="12" fill="#EFF4F1"/><rect x="440" y="312" width="130" height="52" rx="12" fill="var(--rosa)"/></g></>, "0 0 620 430");

export const ilustracoes = {
  madruga: quadro("var(--noite)", <><circle cx="430" cy="280" r="112" fill="var(--ambar)"/><circle cx="210" cy="140" r="66" fill="#EFF4F1"/><circle cx="238" cy="122" r="58" fill="var(--noite)"/><circle cx="90" cy="90" r="4" fill="#EFF4F1"/><circle cx="340" cy="66" r="5" fill="#EFF4F1"/><circle cx="520" cy="104" r="4" fill="#EFF4F1"/><rect y="280" width="640" height="120" fill="var(--frio)"/><path d="M330 306h200M356 330h148M384 354h92" stroke="var(--ambar)" strokeWidth="8" strokeLinecap="round"/></>),
  bulb: quadro("var(--frio)", <><rect x="320" y="96" width="210" height="330" rx="12" fill="var(--noite)"/><rect x="130" y="56" width="250" height="370" rx="12" fill="#FFFFFF"/><rect x="160" y="88" width="120" height="16" rx="8" fill="var(--destaque)"/><g fill="var(--frio)"><rect x="160" y="196" width="32" height="54"/><rect x="204" y="166" width="32" height="84"/><rect x="292" y="180" width="32" height="70"/></g><rect x="248" y="134" width="32" height="116" fill="var(--noite)"/><path d="M160 284h190M160 310h190M160 336h130" stroke="#C2D2CB" strokeWidth="10" strokeLinecap="round"/><circle cx="460" cy="186" r="38" fill="none" stroke="var(--ambar)" strokeWidth="20"/><path d="M412 268h88M412 296h60" stroke="var(--frio)" strokeWidth="10" strokeLinecap="round"/></>),
  eventos: quadro("var(--destaque)", <><g transform="rotate(-9 320 190)"><path d="M120 110h400v52a30 30 0 0 0 0 60v52H120v-52a30 30 0 0 0 0-60z" fill="#FFFFFF"/><path d="M404 122v142" stroke="var(--noite)" strokeWidth="5" strokeDasharray="4 14" strokeLinecap="round"/><rect x="172" y="146" width="150" height="20" rx="10" fill="var(--noite)"/><rect x="172" y="186" width="190" height="12" rx="6" fill="#C2D2CB"/><rect x="172" y="212" width="120" height="12" rx="6" fill="#C2D2CB"/><path d="m438 192 16 16 28-34" fill="none" stroke="var(--destaque)" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round"/></g></>),
  freshpos: quadro("var(--painel-pos)", <><rect x="150" y="70" width="340" height="216" rx="18" fill="var(--noite)"/><rect x="290" y="286" width="60" height="44" fill="var(--noite)"/><rect x="226" y="326" width="188" height="18" rx="9" fill="var(--noite)"/><g><rect x="176" y="96" width="78" height="70" rx="10" fill="var(--frio)"/><rect x="266" y="96" width="78" height="70" rx="10" fill="var(--ambar)"/><rect x="176" y="178" width="78" height="82" rx="10" fill="#EFF4F1"/><rect x="266" y="178" width="78" height="82" rx="10" fill="var(--frio)"/></g><path d="M368 108h94M368 134h94M368 160h60" stroke="#EFF4F1" strokeWidth="9" strokeLinecap="round"/><rect x="364" y="222" width="102" height="38" rx="19" fill="var(--destaque)"/></>),
};

const icone = (d: ReactNode) => (
  <svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{d}</svg>
);

export const iconesRotina = {
  financas: icone(<><rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10h18M16 15h2"/></>),
  veiculos: icone(<><path d="M4 16v-4l2-5h12l2 5v4zM4 12h16"/><circle cx="7.5" cy="17" r="1.8"/><circle cx="16.5" cy="17" r="1.8"/></>),
  compras: icone(<><path d="M4 9h16l-1.8 10H5.8zM8 9l3-5M16 9l-3-5"/></>),
  remedios: icone(<><rect x="2.5" y="8.5" width="19" height="7" rx="3.5" transform="rotate(-40 12 12)"/><path d="m9.7 9.3 4.6 5.4"/></>),
  tarefas: icone(<><rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8 12 3 3 5-6"/></>),
  escola: icone(<><path d="m2 9 10-4 10 4-10 4zM6 11v5c3 2.5 9 2.5 12 0v-5"/></>),
  casa: icone(<><path d="m3 11 9-7 9 7M6 9.5V20h12V9.5M10 20v-6h4v6"/></>),
};
