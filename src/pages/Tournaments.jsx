import { useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const CHIPS = [
  { label: "Todos", tag: null },
  { label: "Amistosos", tag: "amistosos" },
  { label: "Categorias de base", tag: "base" },
  { label: "Copas & Ligas", tag: "copas" },
];

const ITEMS = [
  {
    id: 1,
    tag: "amistosos",
    titulo: "Amistoso Beneficente – Arena Municipal",
    resumo: "Ingresso solidário, renda revertida a projetos da base feminina.",
    quando: "Sáb 16:00",
    onde: "SP • Zona Oeste",
    img: "https://images.unsplash.com/photo-1574629810360-1eca39474242?q=70&w=1200&auto=format&fit=crop",
    href: "/noticias?tag=amistosos",
  },
  {
    id: 2,
    tag: "base",
    titulo: "Festival Sub-17 – Olheiros confirmados",
    resumo: "Formato festival com 6 times, jogos curtos e rodízio.",
    quando: "Dom 09:00–13:00",
    onde: "RJ • Barra",
    img: "https://images.unsplash.com/photo-1593091672012-0f38e16a1c45?q=70&w=1200&auto=format&fit=crop",
    href: "/noticias?tag=base",
  },
  {
    id: 3,
    tag: "copas",
    titulo: "Copa Primavera – Inscrições abertas",
    resumo: "Categorias Livre e Sub-20. Vagas limitadas.",
    quando: "Inscrição até 30/04",
    onde: "Online",
    img: "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?q=70&w=1200&auto=format&fit=crop",
    href: "/tournaments",
  },
  {
    id: 4,
    tag: "amistosos",
    titulo: "Jogo das Minas – edição especial",
    resumo: "Partida amistosa com integração de projetos parceiros.",
    quando: "Qua 20:00",
    onde: "BH • Pampulha",
    img: "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=70&w=1200&auto=format&fit=crop",
    href: "/noticias?tag=amistosos",
  },
];

function useQuery() {
  const { search } = useLocation();
  return new URLSearchParams(search);
}

export default function Tournaments() {
  const q = useQuery();
  const navigate = useNavigate();
  const active = q.get("tag"); // null | 'amistosos' | 'base' | 'copas'

  const list = useMemo(
    () => (!active ? ITEMS : ITEMS.filter(i => i.tag === active)),
    [active]
  );

  return (
    <section className="min-h-screen pt-8 pb-16">
      {/* Hero compacto da seção */}
      <div className="container mx-auto px-6">
        <div className="py-8 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-extrabold">
            Torneios & Agenda
          </h1>
          <p className="mt-2 max-w-2xl mx-auto opacity-80">
            Calendário de jogos, inscrições e cobertura em um só lugar.
          </p>
        </div>

        {/* Chips */}
        <div className="flex gap-2 flex-wrap justify-center mb-6">
          {CHIPS.map((c) => {
            const isActive = (c.tag ?? "") === (active ?? "");
            return (
              <button
                key={c.label}
                onClick={() => navigate(`/tournaments${c.tag ? `?tag=${c.tag}` : ""}`)}
                className={`tag transition ${isActive ? "bg-[var(--mnta)]/20 text-[var(--mnta)] ring-1 ring-[var(--mnta)]/40" : ""}`}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        {/* Grade */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((item) => (
            <a key={item.id} href={item.href} className="card overflow-hidden group">
              <img
                src={item.img}
                alt={item.titulo}
                className="h-44 w-full object-cover transition-transform group-hover:scale-[1.03]"
                loading="lazy" decoding="async"
              />
              <div className="p-4">
                <div className="mb-2 flex items-center gap-2 text-sm">
                  <span className="tag">{item.tag}</span>
                  <span className="px-2 py-[2px] rounded bg-[var(--vio)]/10 text-[var(--vio)]">
                    {item.quando}
                  </span>
                  <span className="opacity-60">{item.onde}</span>
                </div>
                <h3 className="font-extrabold">{item.titulo}</h3>
                <p className="text-sm opacity-80">{item.resumo}</p>
              </div>
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-10">
          <a href="/register" className="btn-outline-sport">Quero inscrever meu time</a>
        </div>
      </div>
    </section>
  );
}
