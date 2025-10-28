import React, { useEffect, useState } from "react";
import { getRandomSensorReading } from "../data/mockSensors";

export default function SensorPanel({ pollInterval = 4000 }) {
  const [reading, setReading] = useState(getRandomSensorReading());
  useEffect(() => {
    const id = setInterval(() => {
      setReading(getRandomSensorReading());
    }, pollInterval);
    return () => clearInterval(id);
  }, [pollInterval]);

  return (
    <div className="card">
      <h4 className="font-semibold mb-2">Live Sensor Feed</h4>
      <div className="grid grid-cols-2 gap-3 text-sm">
        <div>
          <div className="text-gray-500">Soil Moisture</div>
          <div className="text-xl font-bold">{reading.moisture}%</div>
        </div>
        <div>
          <div className="text-gray-500">Pump</div>
          <div className={`text-xl font-bold ${reading.pump === "ON" ? "text-solar-green" : "text-gray-600"}`}>{reading.pump}</div>
        </div>
        <div>
          <div className="text-gray-500">Field Temp</div>
          <div className="text-xl font-bold">{reading.temperature}°C</div>
        </div>
        <div>
          <div className="text-gray-500">Storage Temp</div>
          <div className="text-xl font-bold">{reading.storageTemp}°C</div>
        </div>
      </div>
      <div className="text-xs text-gray-400 mt-3">Updated: {new Date(reading.timestamp).toLocaleTimeString()}</div>
    </div>
  );
}
