
import { useState } from "react";
import {
  MapPin,
  ChevronDown,
  Trash2,
  Pencil,
  Check,
  X,
} from "lucide-react";

export default function AreaSelector({
  areas,
  selected,
  onChange,
  onDelete,
  onEdit,
}) {
  const [editing, setEditing] = useState(false);
  const [newName, setNewName] = useState("");

  const selectedArea = areas.find((area) => area.id === selected);
  const canManage = selected !== "1" && selected !== "2";

  function startEditing() {
    if (!canManage || !selectedArea) return;

    setNewName(selectedArea.name);
    setEditing(true);
  }

  function saveEditing() {
    if (!newName.trim()) return;

    onEdit(selected, newName);
    setEditing(false);
  }

  function handleDelete() {
    if (!canManage || !selectedArea) return;

    const confirmed = window.confirm(
      `Deseja realmente excluir "${selectedArea.name}"?`
    );

    if (confirmed) {
      onDelete(selected);
    }
  }

  return (
    <div className="flex items-center gap-2">
      {editing ? (
        <input
          autoFocus
          value={newName}
          onChange={(event) => setNewName(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") saveEditing();
            if (event.key === "Escape") setEditing(false);
          }}
          className="min-w-0 flex-1 rounded-xl border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:border-green-600"
        />
      ) : (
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
      )}

      {editing ? (
        <>
          <button
            type="button"
            onClick={saveEditing}
            title="Salvar edição"
            className="rounded-xl border border-gray-200 p-3 text-green-700 hover:bg-green-50"
          >
            <Check size={18} />
          </button>

          <button
            type="button"
            onClick={() => setEditing(false)}
            title="Cancelar edição"
            className="rounded-xl border border-gray-200 p-3 text-gray-500 hover:bg-gray-100"
          >
            <X size={18} />
          </button>
        </>
      ) : (
        <>
          <button
            type="button"
            onClick={startEditing}
            disabled={!canManage}
            title="Editar área"
            className="rounded-xl border border-gray-200 bg-white p-3 text-blue-600 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <Pencil size={18} />
          </button>

          <button
            type="button"
            onClick={handleDelete}
            disabled={!canManage}
            title="Excluir área"
            className="rounded-xl border border-gray-200 bg-white p-3 text-red-600 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <Trash2 size={18} />
          </button>
        </>
      )}
    </div>
  );
}