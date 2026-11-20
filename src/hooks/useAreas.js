
import { useState } from "react";

const initialAreas = [
  { id: "1", name: "Área 01 — Plantação principal" },
  { id: "2", name: "Área 02 — Cultivo experimental" },
];

export function useAreas() {
  const [areas] = useState(initialAreas);
  const [selectedArea, setSelectedArea] = useState("1");

  return {
    areas,
    selectedArea,
    setSelectedArea,
  };
}
