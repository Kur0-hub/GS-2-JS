
import { useState } from "react";
import { Thermometer, Droplets, Sprout, Plus } from "lucide-react";

import MetricCard from "../components/dashboard/MetricCard";
import AreaSelector from "../components/dashboard/AreaSelector";
import SensorChart from "../components/dashboard/SensorChart";
import AlertPanel from "../components/dashboard/AlertPanel";
import AddAreaModal from "../components/dashboard/AddAreaModal";

import { useAreas } from "../hooks/useAreas";
import { useSensors } from "../hooks/useSensors";

export default function Dashboard() {
  const {
    areas,
    selectedArea,
    setSelectedArea,
    addArea,
    editArea,
    deleteArea,
  } = useAreas();

  const {
    sensor,
    updatedAt,
    isDemo,
  } = useSensors(selectedArea);

  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!sensor) {
    return (
      <p className="p-6 text-gray-500">
        Carregando dados...
      </p>
    );
  }

  return (
    <div className="space-y-6">
      {/* Cabeçalho e gerenciamento de áreas */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-gray-500">
            Visão geral da propriedade
          </p>

          <h1 className="mt-1 text-2xl font-bold text-[#173D2B]">
            Fazenda Modelo
          </h1>
        </div>

        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
          <div className="w-full sm:w-auto">
            <AreaSelector
              areas={areas}
              selected={selectedArea}
              onChange={setSelectedArea}
              onEdit={editArea}
              onDelete={deleteArea}
            />
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center gap-2 rounded-xl bg-green-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
          >
            <Plus size={17} />
            Adicionar área
          </button>
        </div>
      </div>

      {/* Aviso de demonstração */}
      {isDemo && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800">
          Ambiente de demonstração — os valores não são leituras reais dos sensores.
        </div>
      )}

      {/* Indicadores */}
      <div>
        <div className="mb-3">
          <h2 className="font-bold text-gray-900">
            Condições da área
          </h2>

          <p className="mt-1 text-xs text-gray-500">
            Última atualização demonstrativa: {updatedAt}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <MetricCard
            title="Temperatura do ar"
            value={sensor.temperature}
            unit="°C"
            description="Temperatura ambiente"
            icon={Thermometer}
            color="orange"
          />

          <MetricCard
            title="Umidade do ar"
            value={sensor.airHumidity}
            unit="%"
            description="Umidade relativa do ar"
            icon={Droplets}
            color="blue"
          />

          <MetricCard
            title="Umidade do solo"
            value={sensor.soilHumidity}
            unit="%"
            description="Valor demonstrativo do sensor"
            icon={Sprout}
            color="green"
          />
        </div>
      </div>

      {/* Gráfico e alertas */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <SensorChart data={sensor.history} />
        </div>

        <AlertPanel
          alerts={[
            {
              id: 1,
              title: "Monitoramento ativo",
              description: "A área está utilizando dados demonstrativos.",
            },
          ]}
        />
      </div>

      {/* Modal de cadastro */}
      {isModalOpen && (
        <AddAreaModal
          onClose={() => setIsModalOpen(false)}
          onAdd={addArea}
        />
      )}
    </div>
  );
}
