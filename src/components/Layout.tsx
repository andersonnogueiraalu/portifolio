import type { ReactNode } from "react";
import { NavLink, Link } from "react-router-dom";
import { Moon, Sun, ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
export function Layout({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "dark",
  );
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  }
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">
        Pular para o conteúdo
      </a>
      <header className="header">
        <Link to="/" className="brand" aria-label="Anderson Freitas, início">
          <span className="brand-mark">AF</span>
          <span>
            anderson<span className="muted">.dev</span>
          </span>
        </Link>
        <button
          ref={menuButton}
          className="icon-btn mobile-menu"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="primary-navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="primary-navigation"
          className={open ? "nav open" : "nav"}
          aria-label="Navegação principal"
        >
          {[
            ["/", "Sobre"],
            ["/projetos", "Projetos"],
            ["/entrevistas-tecnicas", "Entrevistas técnicas"],
            ["/contato", "Contato"],
          ].map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={() => {
                setOpen(false);
                menuButton.current?.focus();
              }}
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <button
          className="theme-toggle"
          onClick={toggle}
          aria-label={`Ativar tema ${theme === "dark" ? "claro" : "escuro"}`}
          aria-pressed={theme === "light"}
        >
          {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
        </button>
      </header>
      <main id="main">{children}</main>
      <footer className="footer">
        <span>© {new Date().getFullYear()} Anderson Freitas</span>
        <span>Feito com intenção · Engenharia em evolução</span>
        <a
          href="https://github.com/andersonnogueiraalu"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub <ArrowUpRight size={13} />
        </a>
      </footer>
    </div>
  );
}
