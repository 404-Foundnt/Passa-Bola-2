// src/pages/Home.jsx

import logo from "../assets/passabola.png";
import ale from "../assets/ale.jpg";
import luana from "../assets/luana.jpg";
import React from "react";

const sponsors = [
  { src: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg", alt: "Google" },
  { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/YouTube_2024.svg/300px-YouTube_2024.svg.png", alt: "Youtube" },
  { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Adidas_2022_logo.svg/300px-Adidas_2022_logo.svg.png", alt: "Adidas" },
  { src: "https://upload.wikimedia.org/wikipedia/en/thumb/d/da/Puma_complete_logo.svg/300px-Puma_complete_logo.svg.png", alt: "Puma" },
  { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/PlayStation_logo_and_wordmark.svg/300px-PlayStation_logo_and_wordmark.svg.png", alt: "Playstation" },
];

export default function Home() {
  const programas = [
    {
      t: "Torneios & Amistosos",
      d: "Calendário contínuo de jogos, formatos inclusivos e foco em segurança.",
      img: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?q=70&w=900&auto=format&fit=crop",
      href: "/tournaments",
    },
    {
      t: "Formação de Base",
      d: "Clínicas, categorias de base e mentoria para novas jogadoras e técnicas.",
      img: "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?q=70&w=900&auto=format&fit=crop",
      href: "/home#base",
    },
    {
      t: "Conteúdo & Histórias",
      d: "Séries, entrevistas e cobertura de quem faz o futebol feminino.",
      img: "https://images.unsplash.com/photo-1593091672012-0f38e16a1c45?q=70&w=900&auto=format&fit=crop",
      href: "/noticias",
    },
    {
      t: "Comunidade & Parcerias",
      d: "Rede de projetos, marcas e iniciativas territoriais.",
      img: "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=70&w=900&auto=format&fit=crop",
      href: "/home#parcerias",
    },
  ];

  const news = [
    {
      t: "Festival Sub-17 reúne projetos da região",
      d: "Olheiras confirmadas e amistosos em formato festival para o fim de semana.",
      img: "https://images.unsplash.com/photo-1593091624184-43d4d6acdfb5?q=70&w=900&auto=format&fit=crop",
      tag: "base",
      href: "/noticias?tag=base",
    },
    {
      t: "Amistoso beneficente lota arquibancadas",
      d: "Ação solidária arrecada doações e fortalece a rede local.",
      img: "https://images.unsplash.com/photo-1574629810360-1eca39474242?q=70&w=900&auto=format&fit=crop",
      tag: "amistosos",
      href: "/noticias?tag=amistosos",
    },
    {
      t: "Rumo a 2027: legado em construção",
      d: "Agenda de estádios, base e visibilidade para a próxima geração.",
      img: "https://images.unsplash.com/photo-1551955132-54ac75b70634?q=70&w=900&auto=format&fit=crop",
      tag: "notícias",
      href: "/noticias",
    },
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[78vh] flex items-center">
        <img
          src="https://images.unsplash.com/photo-1594464598915-288a73544464?q=70&w=1600&auto=format&fit=crop"
          alt="Equipe comemorando"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/80 to-transparent" />
        <div className="relative z-10 container mx-auto px-6">
          <img src={logo} alt="Passa a Bola" className="w-28 h-28 md:w-36 md:h-36 mb-6" />
          <h1 className="font-display text-5xl md:text-7xl font-black leading-[0.95]">
            Futebol Feminino,<br /> impacto em <span style={{ color: "var(--primary-color)" }}>campo</span>.
          </h1>
          <p className="mt-4 max-w-2xl text-[var(--text-muted)]">
            Um hub que organiza jogos, conecta projetos, conta histórias e abre portas.
          </p>
          <div className="mt-8 flex gap-3 flex-wrap">
            <a href="/tournaments" className="btn-primary">Ver torneios</a>
            <a href="/register" className="btn-secondary">Participar</a>
          </div>
        </div>
      </section>

      {/* VALORES */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <h2 className="font-display text-4xl md:text-5xl font-extrabold text-center title-line">
            Nossos Valores
          </h2>
          <div className="mt-16 grid md:grid-cols-3 gap-6">
            {[
              { t: "Acesso", d: "Baixa barreira de entrada e formatos acolhedores." },
              { t: "Segurança", d: "Ambiente seguro e regras claras para todas." },
              { t: "Visibilidade", d: "Conteúdo, torneios e parcerias que dão palco." },
            ].map((v) => (
              <article key={v.t} className="p-7 rounded-2xl bg-[var(--bg-off-dark)] border border-[var(--border-color)] hover:border-[var(--primary-color)]/50 transition-all duration-300 hover:-translate-y-1">
                <h3 className="font-display text-2xl font-extrabold text-[var(--primary-color)]">{v.t}</h3>
                <p className="mt-2 text-[var(--text-muted)]">{v.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMAS */}
      <section className="py-8">
        <div className="container mx-auto px-6">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold mb-6">Programas</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {programas.map((p) => (
              <a key={p.t} href={p.href} className="rounded-2xl bg-[var(--bg-off-dark)] border border-[var(--border-color)] hover:border-[var(--primary-color)]/50 transition-all duration-300 group overflow-hidden">
                <img src={p.img} alt={p.t} className="h-40 w-full object-cover group-hover:scale-[1.03] transition-transform" />
                <div className="p-5">
                  <h3 className="font-display font-extrabold text-lg text-[var(--primary-color)]">{p.t}</h3>
                  <p className="mt-1 text-sm text-[var(--text-muted)]">{p.d}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* NOTÍCIAS */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold mb-8">Últimas Notícias</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {news.map((n) => (
              <a key={n.t} href={n.href} className="rounded-2xl bg-[var(--bg-off-dark)] border border-[var(--border-color)] hover:border-[var(--primary-color)]/50 transition-all duration-300 group overflow-hidden">
                <img src={n.img} alt={n.t} className="h-44 w-full object-cover group-hover:scale-[1.03] transition-transform" />
                <div className="p-4">
                  <span className="tag">{n.tag}</span>
                  <h3 className="mt-2 font-extrabold">{n.t}</h3>
                  <p className="text-sm text-[var(--text-muted)]">{n.d}</p>
                </div>
              </a>
            ))}
          </div>
          <div className="text-center mt-10">
            <a href="/noticias" className="btn-secondary">Ver todas</a>
          </div>
        </div>
      </section>

      {/* CRIADORAS */}
      <section className="py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold mb-10">Criadoras</h2>
          <div className="flex flex-col md:flex-row justify-center gap-12">
            {[{nome:"Alê Xavier",cargo:"Co-fundadora",img:ale},{nome:"Luana Maluf",cargo:"Co-fundadora",img:luana}].map(c=>(
              <div key={c.nome} className="flex flex-col items-center">
                <img src={c.img} alt={c.nome} className="w-36 h-36 rounded-full object-cover border-4 border-[var(--primary-color)] mb-4" />
                <h3 className="font-bold text-lg">{c.nome}</h3>
                <p className="text-[var(--text-muted)] font-semibold">{c.cargo}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PATROCINADORES */}
      <section className="py-12">
        <div className="container mx-auto px-6">
          <h2 className="font-display text-2xl font-extrabold text-center mb-8 text-[var(--text-muted)]">Patrocinadores</h2>
          <div className="flex gap-x-12 gap-y-8 items-center justify-center flex-wrap opacity-60 grayscale brightness-200">
            {sponsors.map(s=>(
              <img key={s.alt} src={s.src} alt={s.alt} className="h-8 w-20 object-contain" />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
 