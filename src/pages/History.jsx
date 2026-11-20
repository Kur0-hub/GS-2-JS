
import { useState } from "react";
import { useHistory } from "../hooks/useHistory";

export default function History({ areaId, areas = [] }) {
  const { history, updatedAt, isDemo, hasHistory } = useHistory(areaId);

  const [selectedMetric, setSelectedMetric] = useState("soilHumidity");

  const currentArea = areas.find((area) => area.id === areaId);

  const metrics = {
    soilHumidity: {
      label: "Umidade do solo",
      unit: "%",
      color: "bg-green-600",
    },
    airHumidity: {
      label: "Umidade do ar",
      unit: "%",
      color: "bg-blue-600",
    },
    temperature: {
      label: "Temperatura",
      unit: "°C",
      color: "bg-orange-500",
    },
  };

  const metric = metrics[selectedMetric];

  return (
    <main className="space-y-6">

      {/* Cabeçalho */}
      <header>
        <p className="text-sm font-semibold uppercase tracking-wide text-green-700">
          AgBli / Monitoramento
        </p>

        <h1 className="mt-2 text-3xl font-bold text-slate-800">
          Histórico
        </h1>

        <p className="mt-2 text-slate-500">
          Consulte a evolução dos indicadores ambientais.
        </p>
      </header>

      {/* Área */}
      <section className="rounded-2xl bg-gradient-to-r from-green-800 to-green-600 p-6 text-white">
        <p className="text-sm text-green-100">
          Área selecionada
        </p>

        <h2 className="mt-1 text-xl font-bold">
          {currentArea?.name || "Área não identificada"}
        </h2>

        <p className="mt-3 text-sm text-green-100">
          Última atualização: {updatedAt || "--:--"}
        </p>
      </section>

      {/* Aviso */}
      {isDemo && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <p className="font-semibold text-amber-900">
            Histórico demonstrativo
          </p>

          <p className="mt-1 text-sm text-amber-800">
            Os registros apresentados são simulados e servem
            para demonstrar o funcionamento da plataforma.
          </p>
        </div>
      )}

      {/* Seleção de indicador */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-bold text-slate-800">
          Indicador monitorado
        </h2>

        <div className="flex flex-wrap gap-3">
          {Object.entries(metrics).map(([key, item]) => (
            <button
              key={key}
              onClick={() => setSelectedMetric(key)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                selectedMetric === key
                  ? "bg-green-700 text-white"
                  : "border border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      {/* Gráfico simplificado */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-slate-800">
            Evolução de {metric.label.toLowerCase()}
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Comparação das leituras registradas ao longo do dia.
          </p>
        </div>

        {hasHistory ? (
          <div className="space-y-5">
            {history.map((reading) => {
              const value = reading[selectedMetric];

              const percentage =
                selectedMetric === "temperature"
                  ? Math.min(100, Math.max(0, (value / 50) * 100))
                  : Math.min(100, Math.max(0, value));

              return (
                <div
                  key={reading.id}
                  className="grid grid-cols-[45px_1fr_65px] items-center gap-3"
                >
                  <span className="text-sm font-medium text-slate-500">
                    {reading.time}
                  </span>

                  <div className="h-4 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${metric.color} transition-all`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>

                  <span className="text-right text-sm font-bold text-slate-700">
                    {value}{metric.unit}
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-xl bg-slate-50 p-8 text-center">
            <p className="font-semibold text-slate-700">
              Nenhum registro disponível
            </p>

            <p className="mt-2 text-sm text-slate-500">
              Ainda não existem dados históricos para esta área.
            </p>
          </div>
        )}
      </section>

      {/* Tabela */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 p-6">
          <h2 className="text-xl font-bold text-slate-800">
            Registros de monitoramento
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Leituras detalhadas por horário.
          </p>
        </div>

        {hasHistory ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">Horário</th>
                  <th className="px-5 py-4 font-semibold">Temperatura</th>
                  <th className="px-5 py-4 font-semibold">Umidade do ar</th>
                  <th className="px-5 py-4 font-semibold">Umidade do solo</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {history.map((reading) => (
                  <tr key={reading.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4 font-medium text-slate-700">
                      {reading.time}
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {reading.temperature} °C
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {reading.airHumidity}%
                    </td>

                    <td className="px-5 py-4 font-semibold text-green-700">
                      {reading.soilHumidity}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="p-8 text-center text-sm text-slate-500">
            Não existem registros para exibir.
          </p>
        )}
      </section>

    </main>
  );
}
