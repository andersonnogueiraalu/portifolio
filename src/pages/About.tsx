import {
  ArrowDownRight,
  ArrowUpRight,
  Code2,
  GraduationCap,
} from "lucide-react";
import { Link } from "react-router-dom";
import { profile } from "../data";
import SectionHeading from "../components/SectionHeading";
const stack = [
  ["Backend", "Java · Kotlin · Spring Boot · APIs REST"],
  ["Arquitetura", "Microsserviços · Sistemas distribuídos · DDD"],
  ["Dados & Mensageria", "PostgreSQL · Kafka · RabbitMQ · Redis"],
  ["Cloud & entrega", "AWS · Docker · Kubernetes · CI/CD"],
  ["Qualidade", "JUnit 5 · Mockito · Testcontainers · TDD"],
];
export default function About() {
  return (
    <>
      <section className="hero container">
        <div className="hero-copy">
          <div className="availability">
            <i /> OPEN TO OPPORTUNITIES <span>·</span> BRASIL / REMOTO
          </div>
          <h1>
            Construindo sistemas
            <br />
            <em>que fazem sentido.</em>
          </h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-desc">{profile.summary}</p>
          <div className="hero-actions">
            <Link className="button primary" to="/projetos">
              Explorar projetos <ArrowUpRight size={16} />
            </Link>
            <a
              className="button secondary"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <ArrowUpRight size={16} />
            </a>
            <a
              className="button secondary"
              href={`${import.meta.env.BASE_URL}Anderson_Freitas_CV_Backend_Senior_Atualizado_v2.pdf`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Currículo em PDF <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="hero-foot">
            <span>
              <Code2 size={15} /> {profile.headline}
            </span>
          </div>
        </div>
        <div
          className="hero-art"
          aria-hidden="true"
          aria-label="Ilustração abstrata de conexões entre sistemas"
        >
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="core">
            AF<span>BACKEND</span>
          </div>
          <b className="sat sat-a">Java</b>
          <b className="sat sat-b">API</b>
          <b className="sat sat-c">Cloud</b>
          <b className="sat sat-d">Events</b>
          <div className="art-caption">SYSTEMS THINKING / 01</div>
        </div>
      </section>
      <section className="container section">
        <SectionHeading
          eyebrow="01 / TRAJETÓRIA"
          title="Experiência que conecta contextos."
        >
          Atuação em produtos e plataformas de diferentes escalas, com foco em
          backend, integração e evolução de sistemas.
        </SectionHeading>
        <div className="timeline">
          {profile.experience.map((e, i) => (
            <article className="timeline-item" key={e.company + e.period}>
              <span className="timeline-index">0{i + 1}</span>
              <div>
                <h3>{e.company}</h3>
                <p>{e.focus}</p>
              </div>
              <time>{e.period}</time>
            </article>
          ))}
        </div>
      </section>
      <section className="container section">
        <SectionHeading
          eyebrow="02 / FERRAMENTAS"
          title="Uma stack, vários domínios."
        />
        <div className="stack-grid">
          {stack.map(([name, desc], i) => (
            <div className="stack-card" key={name}>
              <span>0{i + 1}</span>
              <h3>{name}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="container section education">
        <SectionHeading eyebrow="03 / FORMAÇÃO" title="Aprendizado contínuo." />
        <div className="education-grid">
          {profile.education.map((e) => (
            <article className="education-card" key={e.title}>
              <GraduationCap />
              <div>
                <h3>{e.title}</h3>
                <p>{e.institution}</p>
                <span>
                  {"period" in e ? e.period : e.completed}{" "}
                  {"status" in e && e.status ? "· " + e.status : ""}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="container closing-cta">
        <div>
          <span className="eyebrow">PRÓXIMO CAPÍTULO</span>
          <h2>
            Vamos construir algo
            <br />
            <em>bem pensado?</em>
          </h2>
        </div>
        <Link className="button primary" to="/contato">
          Entre em contato <ArrowDownRight size={17} />
        </Link>
      </section>
    </>
  );
}
