
import { useState } from "react";

import Header from "./components/layout/Header";
import Sidebar from "./components/layout/Sidebar";
import BottomNav from "./components/layout/BottomNav";

import Dashboard from "./pages/Dashboard";
import Areas from "./pages/Areas";
import Sensors from "./pages/Sensors";
import History from "./pages/History";

import { useAreas } from "./hooks/useAreas";

export default function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);

  const areaManager = useAreas();

  function handleNavigate(page) {
    setActivePage(page);
    setMenuOpen(false);
  }

  return (
    <div className="min-h-screen bg-[#F4F7F2]">

      {/* Cabeçalho */}
      <Header
        onMenuClick={() => setMenuOpen(true)}
      />

      <div className="mx-auto flex min-h-[calc(100vh-64px)] max-w-[1600px]">

        {/* Menu lateral */}
        <Sidebar
          active={activePage}
          onNavigate={handleNavigate}
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
        />

        {/* Conteúdo principal */}
        <main className="min-w-0 flex-1 px-4 py-6 pb-24 sm:px-6 md:px-8 md:pb-8">

          {/* Dashboard */}
          {activePage === "Dashboard" && (
            <Dashboard
              areaManager={areaManager}
            />
          )}

          {/* Áreas */}
          {activePage === "Áreas" && (
            <Areas
              {...areaManager}
            />
          )}

          {/* Sensores */}
          {activePage === "Sensores" && (
            <Sensors
              areaId={areaManager.selectedArea}
              areas={areaManager.areas}
            />
          )}

          {/* Histórico */}
          {activePage === "Histórico" && (
            <History
              areaId={areaManager.selectedArea}
              areas={areaManager.areas}
            />
          )}

          {/* Configurações */}
          {activePage === "Configurações" && (
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-wide text-green-700">
                AgBli / Sistema
              </p>

              <h1 className="mt-2 text-xl font-bold text-[#173D2B]">
                Configurações
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                Configurações gerais do sistema AgBli.
              </p>
            </section>
          )}

        </main>
      </div>

      {/* Navegação inferior */}
      <BottomNav
        active={activePage}
        onNavigate={handleNavigate}
      />

    </div>
  );
}
