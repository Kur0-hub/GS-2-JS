
export default function MetricCard({
  title,
  value,
  unit,
  description,
  icon: Icon,
  color = "green",
}) {
  const colors = {
    green: "bg-green-100 text-green-800",
    blue: "bg-blue-100 text-blue-800",
    orange: "bg-orange-100 text-orange-800",
  };

  return (
    <article className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <div className={`rounded-xl p-2 ${colors[color]}`}>
          <Icon size={21} />
        </div>
      </div>

      <div className="mt-5 flex items-baseline gap-1">
        <span className="text-3xl font-bold tracking-tight text-gray-900">
          {value}
        </span>
        <span className="text-sm text-gray-500">{unit}</span>
      </div>

      <p className="mt-2 text-xs text-gray-500">{description}</p>
    </article>
  );
}