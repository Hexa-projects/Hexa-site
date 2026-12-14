import { specialties } from "@/data/homeSections";
import HomeCards from "./HomeCards";

/** Especialidades: uma cartela por linha de produto, com o caminho para a página de cada uma. */
const Specialties = () => (
  <section className="specialties" aria-labelledby="specialties-title">
    <div className="specialties__head">
      <h2 id="specialties-title">Especialidades</h2>
      <p>Escolha a linha e veja os modelos, os dados do fabricante e o que a instalação pede.</p>
    </div>
    <HomeCards items={specialties} columns={3} />
  </section>
);

export default Specialties;
