export default function StatusBadge({ online = true }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
      online
        ? "bg-green-100 text-green-800"
        : "bg-gray-100 text-gray-600"
    }`}>
      <span className={`h-2 w-2 rounded-full ${
        online ? "bg-green-600" : "bg-gray-400"
      }`} />
      {online ? "Sistema conectado" : "Desconectado"}
    </span>
  );
}
