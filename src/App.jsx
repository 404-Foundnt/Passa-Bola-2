import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Tournaments from "./pages/Tournaments.jsx";
import BackgroundMesh from "./components/BackgroundMesh.jsx";

export default function App() {
  return (
    <>
      <BackgroundMesh />
      <div className="relative z-10 bg-dots">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/tournaments" element={<Tournaments />} />
            <Route path="*" element={<div className="p-10 text-center">Página não encontrada</div>} />
          </Routes>
        </main>
      </div>
    </>
  );
}