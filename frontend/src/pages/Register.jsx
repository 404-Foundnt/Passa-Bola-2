// src/pages/Register.jsx

import { useState } from "react";
import { Link } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    birthdate: "",
    position: "",
    team: "",
    phone: ""
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleRegister(e) {
    e.preventDefault();
    console.log("Cadastro:", form);
    alert("Cadastro fake... veja no console.log");
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md p-8 rounded-2xl bg-[var(--bg-off-dark)]/80 backdrop-blur-lg border border-[var(--border-color)]">
        <h2 className="text-2xl font-display font-bold mb-6 text-center text-[var(--primary-color)]">
          Cadastro de Jogadora ⚽
        </h2>

        <form onSubmit={handleRegister} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Nome completo"
            value={form.name}
            onChange={handleChange}
            required
            className="block w-full p-3 border border-[var(--border-color)] bg-transparent rounded-lg transition-colors 
                       focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]/50 focus:border-[var(--primary-color)]"
          />
          <input
            type="email"
            name="email"
            placeholder="E-mail"
            value={form.email}
            onChange={handleChange}
            required
            className="block w-full p-3 border border-[var(--border-color)] bg-transparent rounded-lg transition-colors 
                       focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]/50 focus:border-[var(--primary-color)]"
          />
          <input
            type="password"
            name="password"
            placeholder="Senha"
            value={form.password}
            onChange={handleChange}
            required
            className="block w-full p-3 border border-[var(--border-color)] bg-transparent rounded-lg transition-colors 
                       focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]/50 focus:border-[var(--primary-color)]"
          />
          <input
            type="date"
            name="birthdate"
            value={form.birthdate}
            onChange={handleChange}
            className="block w-full p-3 border border-[var(--border-color)] bg-transparent rounded-lg transition-colors 
                       focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]/50 focus:border-[var(--primary-color)]"
          />
          <select
            name="position"
            value={form.position}
            onChange={handleChange}
            className="block w-full p-3 border border-[var(--border-color)] bg-transparent rounded-lg transition-colors 
                       focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]/50 focus:border-[var(--primary-color)]"
          >
            <option value="" className="text-black">Selecione a posição</option>
            <option value="goleira" className="text-black">Goleira</option>
            <option value="zagueira" className="text-black">Zagueira</option>
            <option value="meio-campo" className="text-black">Meio-Campo</option>
            <option value="atacante" className="text-black">Atacante</option>
          </select>
          <input
            type="text"
            name="team"
            placeholder="Time atual (opcional)"
            value={form.team}
            onChange={handleChange}
            className="block w-full p-3 border border-[var(--border-color)] bg-transparent rounded-lg transition-colors 
                       focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]/50 focus:border-[var(--primary-color)]"
          />
          <input
            type="text"
            name="phone"
            placeholder="WhatsApp (opcional)"
            value={form.phone}
            onChange={handleChange}
            className="block w-full p-3 border border-[var(--border-color)] bg-transparent rounded-lg transition-colors 
                       focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]/50 focus:border-[var(--primary-color)]"
          />
          <button
            type="submit"
            className="btn-primary w-full !py-3 !text-base"
          >
            Cadastrar
          </button>
        </form>

        <p className="text-sm text-center mt-6 text-[var(--text-muted)]">
          Já tem conta?{" "}
          <Link to="/login" className="font-semibold text-[var(--primary-color)] hover:underline">
            Fazer login
          </Link>
        </p>
      </div>
    </div>
  );
}