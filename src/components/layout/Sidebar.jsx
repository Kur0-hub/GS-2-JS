
import { LayoutDashboard, Map, History, Settings, X } from "lucide-react";

const items = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Áreas", icon: Map },
  { label: "Histórico", icon: History },
  { label: "Configurações", icon: Settings },
];

export default function Sidebar({ active, onNavigate, open, onClose }) {
  return (
    <>
      {open && (
        <button
          aria-label="Fechar menu"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/30 md:hidden"
        />
      )}

      <aside className={`fixed bottom-0 left-0 top-16 z-50 w-64 border-r border-gray-200 bg-white p-4 transition-transform md:static md:translate-x-0 ${
        open ? "translate-x-0" : "-translate-x-full"
      }`}>
        <div className="mb-5 flex items-center justify-between md:hidden">
          <span className="font-semibold text-gray-700">Menu</span>
          <button onClick={onClose} aria-label="Fechar">
            <X size={20} />
          </button>
        </div>

        <p className="mb-3 px-3 text-xs font-bold uppercase tracking-wider text-gray-400">
          Principal
        </p>

        <nav className="space-y-1">
          {items.map(({ label, icon: Icon }) => (
            <button
              key={label}
              onClick={() => {
                onNavigate(label);
                onClose();
              }}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                active === label
                  ? "bg-green-100 text-green-900"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <Icon size={19} />
              {label}
            </button>
          ))}
        </nav>

        <div className="mt-10 rounded-2xl bg-[#173D2B] p-4 text-white">
          <p className="text-sm font-semibold">AgBli Smart</p>
          <p className="mt-1 text-xs leading-relaxed text-green-100">
            Tecnologia e inteligência para o campo.
          </p>
        </div>
      </aside>
    </>
  );
}
