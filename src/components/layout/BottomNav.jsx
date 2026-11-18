
import { LayoutDashboard, Map, History } from "lucide-react";

const items = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Áreas", icon: Map },
  { label: "Histórico", icon: History },
];

export default function BottomNav({ active, onNavigate }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 flex justify-around border-t border-gray-200 bg-white px-2 py-2 md:hidden">
      {items.map(({ label, icon: Icon }) => (
        <button
          key={label}
          onClick={() => onNavigate(label)}
          className={`flex flex-col items-center gap-1 px-4 py-1 text-xs ${
            active === label ? "font-bold text-green-800" : "text-gray-500"
          }`}
        >
          <Icon size={21} />
          {label}
        </button>
      ))}
    </nav>
  );
}