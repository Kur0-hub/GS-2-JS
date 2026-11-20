
import { useState, useEffect } from "react";

const demoData = {
  "1": {
    temperature: 26.4,
    airHumidity: 68,
    soilHumidity: 42,

    history: [
      { time: "08h", humidity: 55 },
      { time: "09h", humidity: 52 },
      { time: "10h", humidity: 49 },
      { time: "11h", humidity: 46 },
      { time: "12h", humidity: 44 },
      { time: "13h", humidity: 42 },
      { time: "14h", humidity: 42 },
    ],
  },

  "2": {
    temperature: 24.8,
    airHumidity: 72,
    soilHumidity: 57,

    history: [
      { time: "08h", humidity: 65 },
      { time: "09h", humidity: 63 },
      { time: "10h", humidity: 62 },
      { time: "11h", humidity: 60 },
      { time: "12h", humidity: 59 },
      { time: "13h", humidity: 58 },
      { time: "14h", humidity: 57 },
    ],
  },
};

export function useSensors(areaId) {
  const [sensor, setSensor] = useState(null);
  const [updatedAt, setUpdatedAt] = useState("");

  useEffect(() => {
    const selectedData = demoData[areaId] || {
      temperature: 0,
      airHumidity: 0,
      soilHumidity: 0,
      history: [],
};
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
