
import { MapPin, ChevronDown } from "lucide-react";

export default function AreaSelector({ areas, selected, onChange }) {
  return (
    <div className="relative flex items-center gap-2">
      <MapPin size={18} className="text-green-700" />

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
  );
}