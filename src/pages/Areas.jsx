
import { useState } from "react";
import {
  MapPin,
  Plus,
  Pencil,
  Trash2,
  Sprout,
  Search,
  Layers3,
} from "lucide-react";

import AddAreaModal from "../components/dashboard/AddAreaModal";

export default function Areas({
  areas,
  selectedArea,
  setSelectedArea,
  addArea,
  editArea,
  deleteArea,
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filteredAreas = areas.filter((area) =>
    area.name.toLowerCase().includes(search.toLowerCase())
  );

  function handleEdit(area) {
    const newName = window.prompt("Novo nome da área:", area.name);

    if (newName && newName.trim()) {
      editArea(area.id, newName);
    }
  }

  function handleDelete(area) {
    if (area.id === "1" || area.id === "2") {
      window.alert("As áreas principais não podem ser excluídas.");
      return;
    }

    const confirmed = window.confirm(
      `Deseja realmente excluir "${area.name}"?`
    );

    if (confirmed) {
      deleteArea(area.id);
    }
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">

      {/* Cabeçalho */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
            <Layers3 size={15} />
            Gerenciamento
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Áreas de cultivo
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Gerencie e organize as áreas monitoradas pelo AgBli.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#176B43] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#125536]"
        >
          <Plus size={18} />
          Nova área
        </button>
      </section>

      {/* Indicadores */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total de áreas</p>
              <p className="mt-2 text-3xl font-bold text-slate-900">
                {areas.length}
              </p>
            </div>

            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
              <MapPin size={24} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Área selecionada</p>
              <p className="mt-2 truncate text-lg font-bold text-slate-900">
                {areas.find((area) => area.id === selectedArea)?.name || "Nenhuma"}
              </p>
            </div>

            <div className="rounded-xl bg-blue-50 p-3 text-blue-700">
              <Sprout size={24} />
            </div>
          </div>
        </div>

      </section>

      {/* Lista de áreas */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <h2 className="font-bold text-slate-900">
              Áreas cadastradas
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Selecione uma área para visualizar seu monitoramento.
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar área..."
              className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-emerald-600"
            />
          </div>

        </div>

        <div className="divide-y divide-slate-100">

          {filteredAreas.length === 0 ? (
            <div className="p-10 text-center">
              <MapPin size={30} className="mx-auto text-slate-300" />

              <p className="mt-3 font-semibold text-slate-700">
                Nenhuma área encontrada
              </p>

              <p className="mt-1 text-sm text-slate-400">
                Tente pesquisar por outro nome.
              </p>
            </div>
          ) : (

            filteredAreas.map((area) => {
              const isSelected = area.id === selectedArea;
              const isProtected = area.id === "1" || area.id === "2";

              return (
                <div
                  key={area.id}
                  className={`flex flex-col gap-4 p-5 transition sm:flex-row sm:items-center sm:justify-between ${
                    isSelected ? "bg-emerald-50/60" : "hover:bg-slate-50"
                  }`}
                >

                  <div className="flex min-w-0 items-center gap-4">

                    <div className="rounded-xl bg-emerald-100 p-3 text-emerald-800">
                      <Sprout size={22} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate font-semibold text-slate-900">
                        {area.name}
                      </h3>

                      <div className="mt-1 flex flex-wrap items-center gap-2">
                        <span className="text-xs text-slate-400">
                          ID: {area.id.slice(0, 8)}
                        </span>

                        {isSelected && (
                          <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                            SELECIONADA
                          </span>
                        )}
                      </div>
                    </div>

                  </div>

                  <div className="flex flex-wrap items-center gap-2">

                    {!isSelected && (
                      <button
                        onClick={() => setSelectedArea(area.id)}
                        className="rounded-lg border border-emerald-200 px-3 py-2 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-50"
                      >
                        Selecionar
                      </button>
                    )}

                    <button
                      onClick={() => handleEdit(area)}
                      disabled={isProtected}
                      title="Editar área"
                      className="rounded-lg border border-slate-200 p-2.5 text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      onClick={() => handleDelete(area)}
                      disabled={isProtected}
                      title="Excluir área"
                      className="rounded-lg border border-red-100 p-2.5 text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      <Trash2 size={16} />
                    </button>

                  </div>

                </div>
              );
            })
          )}

        </div>
      </section>

      {isModalOpen && (
        <AddAreaModal
          onClose={() => setIsModalOpen(false)}
          onAdd={addArea}
        />
      )}

    </div>
  );
}
