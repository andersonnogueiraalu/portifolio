import { Routes, Route, useLocation, Link } from "react-router-dom";
import { useEffect, useRef } from "react";
import { Layout } from "./components/Layout";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Interviews from "./pages/Interviews";
import Contact from "./pages/Contact";
function NotFound() {
  return (
    <div className="container page-wrap">
      <span className="eyebrow">404 / ROTA NÃO ENCONTRADA</span>
      <h1>
        Esse caminho
        <br />
        <em>não existe.</em>
      </h1>
      <Link className="button primary" to="/">
        Voltar ao início
      </Link>
    </div>
  );
}
export default function App() {
  const location = useLocation();
  const routeContent = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const pages: { [key: string]: [string, string] } = {
      "/": [
        "Sobre",
        "Conheça a trajetória de Anderson Freitas, Desenvolvedor Backend Sênior.",
      ],
      "/sobre": [
        "Sobre",
        "Conheça a trajetória de Anderson Freitas, Desenvolvedor Backend Sênior.",
      ],
      "/projetos": [
        "Projetos",
        "Estudos de caso em backend, arquitetura, modernização e qualidade.",
      ],
      "/entrevistas-tecnicas": [
        "Entrevistas técnicas",
        "Explore 82 tópicos de Java Backend, perguntas, respostas e relações conceituais.",
      ],
      "/contato": ["Contato", "Entre em contato com Anderson Freitas."],
    };
    const [title, description] = pages[location.pathname] || [
      "Página não encontrada",
      "A página solicitada não foi encontrada.",
    ];
    document.title = `${title} | Anderson Freitas`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", description);
    routeContent.current?.focus();
  }, [location.pathname]);
  return (
    <Layout>
      <div ref={routeContent} tabIndex={-1} className="route-content">
      <Routes>
        <Route path="/" element={<About />} />
        <Route path="/sobre" element={<About />} />
        <Route path="/projetos" element={<Projects />} />
        <Route path="/entrevistas-tecnicas" element={<Interviews />} />
        <Route path="/contato" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      </div>
    </Layout>
  );
}
