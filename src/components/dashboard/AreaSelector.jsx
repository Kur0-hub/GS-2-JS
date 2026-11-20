
import { MapPin, ChevronDown, Trash2 } from "lucide-react";

export default function AreaSelector({
  areas,
  selected,
  onChange,
  onDelete,
}) {
  const selectedArea = areas.find((area) => area.id === selected);

  const canDelete = selected !== "1" && selected !== "2";

  function handleDelete() {
    if (!canDelete || !selectedArea) return;

    const confirmed = window.confirm(
      `Deseja realmente excluir "${selectedArea.name}"?`
    );

    if (confirmed) {
      onDelete(selected);
    }
  }

  return (
    <div className="flex items-center gap-2">
      <div className="relative flex min-w-0 flex-1 items-center gap-2">
        <MapPin size={18} className="shrink-0 text-green-700" />

        <select
          value={selected}
          onChange={(event) => onChange(event.target.value)}
          className="w-full appearance-none rounded-xl border border-gray-200 bg-white py-3 pl-3 pr-9 text-sm font-semibold text-gray-800 outline-none focus:border-green-600"
        >
          {areas.map((area) => (
            <option key={area.id} value={area.id}>
              {area.name}
            </option>
          ))}
        </select>

        <ChevronDown
          size={17}
          className="pointer-events-none absolute right-3 text-gray-500"
        />
      </div>

      <button
        type="button"
        onClick={handleDelete}
        disabled={!canDelete}
        title={canDelete ? "Excluir área" : "Área protegida"}
        className="shrink-0 rounded-xl border border-gray-200 bg-white p-3 text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-30"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
}
