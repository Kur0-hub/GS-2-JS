
import { AlertTriangle, CheckCircle2 } from "lucide-react";

export default function AlertPanel({ alerts }) {
  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <h2 className="font-bold text-gray-900">Alertas e observações</h2>

      <div className="mt-4 space-y-3">
        {alerts.length === 0 ? (
          <div className="flex items-center gap-3 text-sm text-gray-500">
            <CheckCircle2 className="text-green-600" size={20} />
            Nenhuma observação registrada.
          </div>
        ) : (
          alerts.map((alert) => (
            <div key={alert.id} className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 shrink-0 text-orange-500" size={20} />
              <div>
                <p className="text-sm font-semibold text-gray-800">
                  {alert.title}
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  {alert.description}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}