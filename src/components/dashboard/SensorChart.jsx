
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

export default function SensorChart({ data }) {
  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="font-bold text-gray-900">Histórico de umidade</h2>
        <p className="mt-1 text-xs text-gray-500">
          Dados demonstrativos da área selecionada
        </p>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="soilGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#287A4B" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#287A4B" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="time" tick={{ fontSize: 11 }} />
            <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="humidity"
              stroke="#287A4B"
              strokeWidth={3}
              fill="url(#soilGradient)"
              name="Umidade do solo"
              unit="%"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}