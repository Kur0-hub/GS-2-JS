
import { useState } from "react";

const initialAreas = [
  { id: "1", name: "Área 01 — Plantação principal" },
  { id: "2", name: "Área 02 — Cultivo experimental" },
];

export function useAreas() {
  const [areas, setAreas] = useState(initialAreas);
  const [selectedArea, setSelectedArea] = useState("1");

  function addArea(name) {
    const newArea = {
      id: crypto.randomUUID(),
      name: name.trim(),
    };

    if (!newArea.name) return;

    setAreas((currentAreas) => [...currentAreas, newArea]);
    setSelectedArea(newArea.id);
  }

  return {
    areas,
    selectedArea,
    setSelectedArea,
    addArea,
  };
}