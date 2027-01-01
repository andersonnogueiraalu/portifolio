import { useMemo, useState } from "react";
import { ArrowUpRight, Layers3 } from "lucide-react";
import { projectData } from "../data";
import SectionHeading from "../components/SectionHeading";
const filters = [
  "Todos",
  "Modernização",
  "Arquitetura",
  "Qualidade",
  "Plataforma",
  "IA",
];
function theme(p: any) {
  const s = (p.title + " " + p.technologies.join(" ")).toLowerCase();
  if (s.includes("ia") || s.includes("harness")) return "IA";
  if (s.includes("plataforma") || s.includes("opa")) return "Plataforma";
  if (
    s.includes("vulnerabilidade") ||
    s.includes("qualidade") ||
    s.includes("api")
  )
    return "Qualidade";
  if (s.includes("integração") || s.includes("coordenação"))
    return "Arquitetura";
  return "Modernização";
}
export default function Projects() {
  const [filter, setFilter] = useState("Todos");
  const items = useMemo(
    () =>
      projectData.filter(
        (p) => p.publicSafe && (filter === "Todos" || theme(p) === filter),
      ),
    [filter],
  );
  return (
    <div className="container page-wrap">
      <SectionHeading
        eyebrow="TRABALHO SELECIONADO / 2023—2026"
        title="Projetos & decisões."
      >
        Estudos de caso anonimizados. Cada status descreve o estágio documentado
        — não uma promessa de entrega.
      </SectionHeading>
      <div className="filter-row" role="group" aria-label="Filtrar projetos">
        {filters.map((f) => (
          <button
            key={f}
            className={filter === f ? "filter active" : "filter"}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <p className="filter-count" aria-live="polite">
        {items.length} {items.length === 1 ? "projeto encontrado" : "projetos encontrados"}
      </p>
      <div className="project-grid">
        {items.map((p, i) => (
          <article className="project-card" key={p.id}>
            <div className="project-top">
              <span className="project-number">
                CASE / 0{projectData.indexOf(p) + 1}
              </span>
              <span className="status">{p.status}</span>
            </div>
            <div className="project-icon">
              <Layers3 />
            </div>
            <h3>{p.title}</h3>
            <p className="project-challenge">{p.challenge}</p>
            <div className="project-detail">
              <b>Contribuição</b>
              <p>{p.contribution}</p>
            </div>
            <div className="project-detail">
              <b>Resultado</b>
              <p>{p.result}</p>
            </div>
            <div className="tags">
              {p.technologies.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            <div className="project-note">
              Descrição pública anonimizada · sem identificadores internos
            </div>
          </article>
        ))}
      </div>
      <p className="editorial-note">
        As experiências e os resultados são apresentados conforme o material de
        origem. Métricas declaradas em currículo e entregas sem confirmação
        independente não são tratadas como indicadores auditados.
      </p>
    </div>
  );
}
