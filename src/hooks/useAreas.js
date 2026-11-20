
import { useState } from "react";

const initialAreas = [
  { id: "1", name: "Área 01 — Plantação principal" },
  { id: "2", name: "Área 02 — Cultivo experimental" },
];

export function useAreas() {
  const [areas, setAreas] = useState(initialAreas);
  const [selectedArea, setSelectedArea] = useState("1");

  function addArea(name) {
    const trimmedName = name.trim();

    if (!trimmedName) return;

    const newArea = {
      id: crypto.randomUUID(),
      name: trimmedName,
    };

    setAreas((current) => [...current, newArea]);
    setSelectedArea(newArea.id);
  }

  function editArea(areaId, newName) {
    const trimmedName = newName.trim();

    if (!trimmedName) return;

    setAreas((current) =>
      current.map((area) =>
        area.id === areaId
          ? { ...area, name: trimmedName }
          : area
      )
    );
  }

  function deleteArea(areaId) {
    if (areaId === "1" || areaId === "2") return;

    setAreas((current) =>
      current.filter((area) => area.id !== areaId)
    );

    if (selectedArea === areaId) {
      setSelectedArea("1");
    }
  }

  return {
    areas,
    selectedArea,
    setSelectedArea,
    addArea,
    editArea,
    deleteArea,
  };
}
