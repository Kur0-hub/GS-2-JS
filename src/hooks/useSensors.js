
import { useEffect, useState } from "react";

const demoData = {
  "1": {
    temperature: 26.4,
    airHumidity: 68,
    soilHumidity: 42,
    history: [
      { time: "08h", humidity: 48 },
      { time: "09h", humidity: 46 },
      { time: "10h", humidity: 44 },
      { time: "11h", humidity: 43 },
      { time: "12h", humidity: 42 },
      { time: "13h", humidity: 42 },
    ],
  },
  "2": {
    temperature: 24.8,
    airHumidity: 72,
    soilHumidity: 57,
    history: [
      { time: "08h", humidity: 62 },
      { time: "09h", humidity: 61 },
      { time: "10h", humidity: 60 },
      { time: "11h", humidity: 59 },
      { time: "12h", humidity: 58 },
      { time: "13h", humidity: 57 },
    ],
  },
};

export function useSensors(areaId) {
  const [sensor, setSensor] = useState(null);
  const [updatedAt, setUpdatedAt] = useState("");

  useEffect(() => {
    const selectedData = demoData[areaId];

    setSensor(selectedData || null);

    setUpdatedAt(
      new Date().toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
      })
    );
  }, [areaId]);

  return {
    sensor,
    updatedAt,
    isDemo: true,
  };
}