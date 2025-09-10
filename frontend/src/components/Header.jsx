// src/components/Header.jsx

import { NavLink, useNavigate } from "react-router-dom";
import logo from "../assets/passabola.png";

const SCORES = [
  { home: "Cor F", away: "Pal F", score: "1–1" },
  { home: "San F", away: "Int F", score: "0–3" },
  { home: "Cru F", away: "Gre F", score: "2–2" },
  { home: "Flu F", away: "Fla F", score: "2–1" },
];

export default function Header() {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 bg-[var(--bg-dark)]/80 backdrop-blur-lg border-b border-[var(--border-color)]">
      {/* TOP BAR */}
      <div className="container mx-auto px-4 md:px-6 h-14 flex items-center justify-between gap-3">
        {/* LOGO */}
        <button onClick={() => navigate("/home")} className="flex items-center gap-2">
          <img src={logo} alt="Passa a Bola" className="h-7 w-auto" />
          <span className="sr-only">Passa a Bola</span>
        </button>

        {/* BUSCA (desktop) */}
        <div className="hidden md:block flex-1 max-w-[520px]">
          <input
            type="search"
            placeholder="Buscar torneios, times, notícias…"
            className="w-full h-10 rounded-full border border-[var(--border-color)] bg-transparent px-4 outline-none 
                       focus:ring-2 focus:ring-[var(--primary-color)]/40 transition-colors focus:border-[var(--primary-color)]/60"
          />
        </div>

        {/* NAV */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-[var(--text-muted)]">
          <NavLink to="/home" className={({isActive}) => `transition ${isActive ? 'text-[var(--text-light)]' : 'hover:text-[var(--text-light)]'}`}>Início</NavLink>
          <NavLink to="/tournaments" className={({isActive}) => `transition ${isActive ? 'text-[var(--text-light)]' : 'hover:text-[var(--text-light)]'}`}>Torneios</NavLink>
          <NavLink to="/noticias" className={({isActive}) => `transition ${isActive ? 'text-[var(--text-light)]' : 'hover:text-[var(--text-light)]'}`}>Notícias</NavLink>
        </nav>

        {/* AÇÕES */}
        <div className="flex items-center gap-2">
          <button onClick={() => navigate("/login")} className="btn-secondary !h-9 !px-4 !text-sm">
            Login
          </button>
          <button onClick={() => navigate("/register")} className="btn-primary !h-9 !px-5 !text-sm">
            Inscreva-se
          </button>
        </div>
      </div>

      {/* TICKER / PLACAR */}
      <div className="border-t border-[var(--border-color)]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="relative overflow-hidden my-2 border border-[var(--border-color)] bg-[var(--bg-off-dark)]">
            <div className="whitespace-nowrap animate-[ticker_18s_linear_infinite] hover:[animation-play-state:paused] px-6 py-[6px] text-sm font-semibold">
              {[...SCORES, ...SCORES].map((m, i) => (
                <span key={i} className="mr-8 inline-flex items-center gap-2 text-[var(--text-muted)]">
                  <span>{m.home}</span>
                  <span className="opacity-50">vs</span>
                  <span>{m.away}</span>
                  <span className="ml-1 px-2 py-[2px] rounded text-xs bg-[var(--primary-color)]/10 text-[var(--primary-color)]">
                    {m.score}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`@keyframes ticker{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}`}</style>
    </header>
  );
}