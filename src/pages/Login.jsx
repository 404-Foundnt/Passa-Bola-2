// src/pages/Login.jsx

import { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(e) {
    e.preventDefault();
    console.log("Login com:", { email, password });
    alert("Tentando login... veja no console.log");
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md p-8 rounded-2xl bg-[var(--bg-off-dark)]/80 backdrop-blur-lg border border-[var(--border-color)]">
        <h1 className="text-3xl font-display font-bold mb-6 text-center text-[var(--primary-color)]">
          Passa a Bola ⚽
        </h1>

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="block w-full p-3 border border-[var(--border-color)] bg-transparent rounded-lg transition-colors 
                       focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]/50 focus:border-[var(--primary-color)]"
            required
          />
          <input
            type="password"
            placeholder="Senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="block w-full p-3 border border-[var(--border-color)] bg-transparent rounded-lg transition-colors 
                       focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]/50 focus:border-[var(--primary-color)]"
            required
          />
          <button
            type="submit"
            className="btn-primary w-full !py-3 !text-base"
          >
            Entrar
          </button>
        </form>

        <p className="text-sm text-center mt-6 text-[var(--text-muted)]">
          Não tem conta?{" "}
          <Link to="/register" className="font-semibold text-[var(--primary-color)] hover:underline">
            Cadastre-se
          </Link>
        </p>
      </div>
    </div>
  );
}