import { useState } from "react";
import {
  ArrowUpRight,
  Copy,
  Check,
  Mail,
  Github,
  Linkedin,
} from "lucide-react";
import { profile } from "../data";
import SectionHeading from "../components/SectionHeading";
export default function Contact() {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = "mailto:" + profile.email;
    }
  }
  return (
    <div className="container page-wrap contact-page">
      <SectionHeading
        eyebrow="CONTATO / CONVERSA ABERTA"
        title={
          <>
            Boas conversas começam
            <br />
            <em>com uma mensagem.</em>
          </>
        }
      >
        Disponível para conversar sobre engenharia backend, arquitetura de
        software e oportunidades alinhadas a desafios técnicos relevantes.
      </SectionHeading>
      <div className="contact-panel">
        <div>
          <span className="eyebrow">FALE DIRETAMENTE</span>
          <h3>{profile.email}</h3>
          <p>
            Prefiro conversas objetivas, com contexto sobre o desafio e o time.
          </p>
          <button className="button primary" onClick={copy}>
            {copied ? <Check size={16} /> : <Copy size={16} />}{" "}
            {copied ? "E-mail copiado" : "Copiar e-mail"}
          </button>
        </div>
        <a className="contact-link" href={"mailto:" + profile.email}>
          <Mail />
          <span>
            <b>E-mail</b>
            <small>Enviar uma mensagem</small>
          </span>
          <ArrowUpRight />
        </a>
        <a
          className="contact-link"
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Linkedin />
          <span>
            <b>LinkedIn</b>
            <small>Conectar profissionalmente</small>
          </span>
          <ArrowUpRight />
        </a>
        <a
          className="contact-link"
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Github />
          <span>
            <b>GitHub</b>
            <small>Explorar repositórios públicos</small>
          </span>
          <ArrowUpRight />
        </a>
      </div>
      <p className="privacy-footnote">
        Este site não coleta dados nem envia formulários. O contato acontece
        diretamente pelos canais acima.
      </p>
    </div>
  );
}
