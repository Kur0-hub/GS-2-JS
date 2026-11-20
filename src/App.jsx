
import { useState } from "react";

import Header from "./components/layout/Header";
import Sidebar from "./components/layout/Sidebar";
import BottomNav from "./components/layout/BottomNav";

import Dashboard from "./pages/Dashboard";
import Areas from "./pages/Areas";

import { useAreas } from "./hooks/useAreas";

export default function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);

  const areaManager = useAreas();

  return (
    <div className="min-h-screen bg-[#F4F7F2]">

      <Header onMenuClick={() => setMenuOpen(true)} />

      <div className="mx-auto flex min-h-[calc(100vh-64px)] max-w-[1600px]">

        <Sidebar
          active={activePage}
          onNavigate={setActivePage}
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
        />

        <main className="min-w-0 flex-1 px-4 py-6 pb-24 sm:px-6 md:px-8 md:pb-8">

          {activePage === "Dashboard" && (
            <Dashboard areaManager={areaManager} />
          )}

          {activePage === "Áreas" && (
            <Areas {...areaManager} />
          )}

          {activePage === "Histórico" && (
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h1 className="text-xl font-bold text-[#173D2B]">
                Histórico
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Consulte o histórico de monitoramento das áreas.
              </p>
            </section>
          )}

          {activePage === "Configurações" && (
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h1 className="text-xl font-bold text-[#173D2B]">
                Configurações
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Configurações do sistema AgBli.
              </p>
            </section>
          )}

        </main>
      </div>

      <BottomNav
        active={activePage}
        onNavigate={setActivePage}
      />

    </div>
  );
}
