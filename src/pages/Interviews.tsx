import { useMemo, useState, useEffect, useRef } from "react";
import {
  Search,
  ZoomIn,
  ZoomOut,
  Maximize2,
  X,
  Network,
  List,
  ArrowUpRight,
} from "lucide-react";
import { categories, topics, filterTopics, graphEdges } from "../data";
import type { Topic } from "../types";
import SectionHeading from "../components/SectionHeading";
const palette = [
  "#79d9d0",
  "#9d91ff",
  "#f2b76c",
  "#78a9ee",
  "#e88db8",
  "#9cc98c",
  "#e59a79",
];
export default function Interviews() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [level, setLevel] = useState("");
  const [selected, setSelected] = useState<Topic | null>(null);
  const [zoom, setZoom] = useState(() => (window.innerWidth < 760 ? 0.72 : 1));
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number; px: number; py: number } | null>(
    null,
  );
  const [mode, setMode] = useState<"list" | "graph">(() =>
    window.innerWidth < 760 ? "list" : "graph",
  );
  const [expanded, setExpanded] = useState<number | null>(0);
  const triggerRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const closeTopic = () => {
    setSelected(null);
    window.setTimeout(() => triggerRef.current?.focus(), 0);
  };
  const filtered = useMemo(
    () => filterTopics(topics, query, category, level),
    [query, category, level],
  );
  const edges = useMemo(() => graphEdges(topics), []);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") setSelected(null);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  useEffect(() => {
    if (selected) closeButtonRef.current?.focus();
  }, [selected]);
  useEffect(() => {
    if (!selected) return;
    const dialog = document.querySelector<HTMLElement>(".topic-modal");
    if (!dialog) return;
    const selector = 'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const items = [...dialog.querySelectorAll<HTMLElement>(selector)];
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selected]);
  const positioned = useMemo(
    () =>
      topics.map((t, i) => {
        const angle = (i / topics.length) * Math.PI * 2;
        const ring = 190 + (Math.floor(i / 18) % 3) * 90;
        return {
          ...t,
          x: 430 + Math.cos(angle) * ring,
          y: 340 + Math.sin(angle) * ring,
        };
      }),
    [],
  );
  const changeZoom = (next: number) =>
    setZoom(Math.max(0.55, Math.min(1.6, next)));
  useEffect(() => {
    if (!query.trim()) {
      setPan({ x: 0, y: 0 });
      return;
    }
    const match = positioned.find((n) => filtered.some((f) => f.id === n.id));
    if (match && ref.current) {
      const scale =
        Math.min(
          ref.current.clientWidth / 860,
          ref.current.clientHeight / 680,
        ) * zoom;
      setPan({ x: (430 - match.x) * scale, y: (340 - match.y) * scale });
    }
  }, [query, zoom, positioned, filtered, mode]);
  const byId = new Map<string, (typeof positioned)[number]>(
    positioned.map((n) => [n.id, n] as const),
  );
  const visible = new Set(filtered.map((n) => n.id));
  return (
    <div className="container page-wrap interview-page">
      <SectionHeading
        eyebrow="LABORATÓRIO DE ESTUDO / 82 TÓPICOS"
        title="Conecte os conceitos."
      >
        Uma trilha visual de Java Backend: explore fundamentos, compare decisões
        e aprofunde os assuntos que aparecem recorrentemente em entrevistas
        técnicas.
      </SectionHeading>
      <div className="interview-toolbar">
        <label className="search-box">
          <Search size={17} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar tópico, conceito ou tecnologia..."
            aria-label="Buscar tópicos"
          />
        </label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label="Filtrar por categoria"
        >
          <option value="">Todas as áreas</option>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          aria-label="Filtrar por nível"
        >
          <option value="">Todos os níveis</option>
          <option>fundamentos</option>
          <option>intermediário</option>
          <option>avançado</option>
        </select>
      </div>
      <div className="graph-meta">
        <span>
          <b>{filtered.length}</b> de {topics.length} tópicos
        </span>
        <div className="view-switch">
          <button
            className={mode === "graph" ? "active" : ""}
            onClick={() => setMode("graph")}
          >
            <Network size={15} /> Constelação
          </button>
          <button
            className={mode === "list" ? "active" : ""}
            onClick={() => setMode("list")}
          >
            <List size={15} /> Lista
          </button>
        </div>
      </div>
      {mode === "graph" ? (
        <div className="graph-layout">
          <div
            className="graph-canvas"
            ref={ref}
            onPointerDown={(e) => {
              if ((e.target as HTMLElement).closest?.(".node, .graph-controls"))
                return;
              drag.current = {
                x: e.clientX,
                y: e.clientY,
                px: pan.x,
                py: pan.y,
              };
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (drag.current)
                setPan({
                  x: drag.current.px + e.clientX - drag.current.x,
                  y: drag.current.py + e.clientY - drag.current.y,
                });
            }}
            onPointerUp={() => {
              drag.current = null;
            }}
            onPointerCancel={() => {
              drag.current = null;
            }}
            onWheel={(e) => {
              e.preventDefault();
              changeZoom(zoom * (e.deltaY < 0 ? 1.1 : 0.9));
            }}
          >
            <div className="graph-controls">
              <button
                aria-label="Diminuir zoom"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => changeZoom(zoom / 1.15)}
              >
                <ZoomOut />
              </button>
              <span aria-live="polite">{Math.round(zoom * 100)}%</span>
              <button
                aria-label="Aumentar zoom"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => changeZoom(zoom * 1.15)}
              >
                <ZoomIn />
              </button>
              <button
                aria-label="Redefinir zoom e posição"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={() => {
                  setZoom(1);
                  setPan({ x: 0, y: 0 });
                }}
              >
                <Maximize2 />
              </button>
            </div>
            <svg
              viewBox="0 0 860 680"
              role="img"
              aria-label="Constelação interativa de tópicos Java Backend"
              style={{
                transform: `translate(${pan.x}px,${pan.y}px) scale(${zoom})`,
              }}
            >
              <defs>
                <radialGradient id="glow">
                  <stop stopColor="#78d9d0" stopOpacity=".22" />
                  <stop offset="1" stopColor="#78d9d0" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="430" cy="340" r="125" fill="url(#glow)" />
              {edges.map((e) => {
                const a = byId.get(e.source),
                  b = byId.get(e.target);
                if (!a || !b) return null;
                return (
                  <line
                    key={e.source + e.target}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    className={
                      visible.has(e.source) && visible.has(e.target)
                        ? "edge"
                        : "edge dim"
                    }
                  />
                );
              })}
              <circle cx="430" cy="340" r="42" className="graph-core" />
              <text x="430" y="336" textAnchor="middle" className="core-label">
                JAVA
              </text>
              <text x="430" y="351" textAnchor="middle" className="core-sub">
                BACKEND
              </text>
              {positioned.map((n) => (
                <g
                  key={n.id}
                  className={
                    !visible.has(n.id)
                      ? "node hidden"
                      : selected?.id === n.id
                        ? "node selected"
                        : query.trim() &&
                            [n.label, n.summary, n.category, ...n.tags]
                              .join(" ")
                              .toLocaleLowerCase("pt-BR")
                              .includes(query.trim().toLocaleLowerCase("pt-BR"))
                          ? "node match"
                          : "node"
                  }
                  role="button"
                  tabIndex={visible.has(n.id) ? 0 : -1}
                  aria-label={`Abrir tópico ${n.label}`}
                  onClick={(event) => { triggerRef.current = event.currentTarget as unknown as HTMLElement; setSelected(n); }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelected(n);
                    }
                  }}
                >
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={selected?.id === n.id ? 9 : 6}
                    fill={
                      palette[categories.indexOf(n.category) % palette.length]
                    }
                  />
                  <circle cx={n.x} cy={n.y} r="13" className="node-hit" />
                  <text x={n.x + 10} y={n.y + 4}>
                    {n.label}
                  </text>
                </g>
              ))}
            </svg>
            <div className="graph-hint">
              Selecione um nó para abrir o guia de estudo
            </div>
          </div>
          <aside className="graph-side">
            <span className="eyebrow">MAPA DE CONHECIMENTO</span>
            <h3>Do conceito à decisão.</h3>
            <p>
              Os vínculos mostram relações conceituais entre tópicos. Use busca
              e filtros para reduzir o mapa.
            </p>
            <div className="legend">
              {categories.slice(0, 7).map((c, i) => (
                <span key={c}>
                  <i style={{ background: palette[i] }} />
                  {c}
                </span>
              ))}
            </div>
            <button className="text-button" onClick={() => setMode("list")}>
              Explorar em lista <ArrowUpRight size={15} />
            </button>
          </aside>
        </div>
      ) : (
        <div className="topic-list">
          {filtered.map((t) => (
            <button
              className="topic-row"
              key={t.id}
              onClick={() => setSelected(t)}
            >
              <span
                className="topic-dot"
                style={{
                  background:
                    palette[categories.indexOf(t.category) % palette.length],
                }}
              />
              <span>
                <b>{t.label}</b>
                <small>
                  {t.category} · {t.level}
                </small>
              </span>
              <ArrowUpRight size={16} />
            </button>
          ))}
        </div>
      )}
      {selected && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <section
            className="topic-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="topic-title"
          >
            <button
              ref={closeButtonRef}
              className="modal-close"
              onClick={closeTopic}
              aria-label="Fechar tópico"
            >
              <X />
            </button>
            <span className="eyebrow">
              {selected.category} / {selected.level}
            </span>
            <h2 id="topic-title">{selected.label}</h2>
            <p className="topic-summary">{selected.summary}</p>
            {selected.example && (
              <div className="code-example">
                <b>EXEMPLO DE CÓDIGO</b>
                <pre>
                  <code>{selected.example}</code>
                </pre>
              </div>
            )}
            <div className="question-stack">
              {selected.questions.map((q, i) => (
                <article key={q.question}>
                  <button
                    onClick={() => setExpanded(expanded === i ? null : i)}
                    aria-expanded={expanded === i}
                  >
                    <span>0{i + 1} / PERGUNTA</span>
                    <b>{q.question}</b>
                    <span>{expanded === i ? "−" : "+"}</span>
                  </button>
                  {expanded === i && <p>{q.answer}</p>}
                </article>
              ))}
            </div>
            <div className="related">
              <b>Conceitos relacionados</b>
              <div>
                {selected.relatedIds
                  .map((id) => topics.find((t) => t.id === id))
                  .filter(Boolean)
                  .map((t) => (
                    <button
                      key={t!.id}
                      onClick={(event) => {
                        triggerRef.current = event.currentTarget;
                        setSelected(t!);
                        setExpanded(0);
                      }}
                    >
                      {t!.label} ↗
                    </button>
                  ))}
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
