
import { Sprout, Menu } from "lucide-react";
import StatusBadge from "../common/statusBadge";

export default function Header({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 md:px-8">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 hover:bg-gray-100 md:hidden"
          aria-label="Abrir menu"
        >
          <Menu size={22} />
        </button>

        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-100 text-green-800">
            <Sprout size={23} />
          </div>
          <span className="text-xl font-bold tracking-tight text-[#173D2B]">
            AgBli
          </span>
        </div>
      </div>

      <StatusBadge />
    </header>
  );
}
