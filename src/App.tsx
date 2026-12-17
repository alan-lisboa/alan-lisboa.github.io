import { lerRota } from "./config";
import Inicio from "./paginas/Inicio";
import Perfil from "./paginas/Perfil";
import { en } from "./textos/en";
import { pt } from "./textos/pt";

const textos = { pt, en };

const App = ({ caminho }: { caminho: string }) => {
  const { idioma, pagina } = lerRota(caminho);
  const Pagina = pagina === "perfil" ? Perfil : Inicio;
  return <Pagina t={textos[idioma]} idioma={idioma} />;
};

export default App;
