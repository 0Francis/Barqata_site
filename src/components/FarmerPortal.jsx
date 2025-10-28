import React from "react";
import SensorPanel from "./SensorPanel";
import { FARMERS } from "../data/mockSensors";
import placeholder from "../assets/placeholder-farmer.jpg";

export default function FarmerPortal() {
  // simple: pick first farmer for demo
  const farmer = FARMERS[0];

  const irrigationLogs = [
    { date: "2025-10-25", duration: "30m", volumeL: 120 },
    { date: "2025-10-24", duration: "20m", volumeL: 80 },
    { date: "2025-10-22", duration: "40m", volumeL: 150 }
  ];

  return (
    <div className="space-y-6">
      <div className="flex gap-6 items-center">
        <img src={placeholder} alt="farmer" className="w-28 h-28 rounded-lg object-cover" />
        <div>
          <div className="text-2xl font-semibold">{farmer.name}</div>
          <div className="text-sm text-gray-500">{farmer.location} — Farmer ID: {farmer.id}</div>
          <div className="mt-3 flex gap-3">
            <div className="px-3 py-2 rounded-md bg-gray-100">
              <div className="text-xs text-gray-500">Storage Used</div>
              <div className="font-semibold">{farmer.storageUsedKg} kg</div>
            </div>
            <div className="px-3 py-2 rounded-md bg-gray-100">
              <div className="text-xs text-gray-500">Irrigation events</div>
              <div className="font-semibold">{farmer.irrigationEvents}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="md:col-span-2 space-y-4">
          <div className="card">
            <h4 className="font-semibold mb-2">Irrigation Logs</h4>
            <table className="w-full text-sm">
              <thead className="text-left text-gray-500">
                <tr><th>Date</th><th>Duration</th><th>Volume (L)</th></tr>
              </thead>
              <tbody>
                {irrigationLogs.map((l, i) => (
                  <tr key={i} className="border-t">
                    <td className="py-2">{l.date}</td>
                    <td>{l.duration}</td>
                    <td>{l.volumeL}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card">
            <h4 className="font-semibold mb-2">Storage Usage</h4>
            <div className="w-full bg-gray-100 rounded-full h-4 overflow-hidden">
              <div style={{ width: `${Math.min(100, (farmer.storageUsedKg / 300) * 100)}%` }} className="h-4 bg-solar-green"></div>
            </div>
            <div className="text-sm text-gray-500 mt-2">{farmer.storageUsedKg} kg used of 300 kg capacity</div>
          </div>
        </div>

        <div className="space-y-4">
          <SensorPanel pollInterval={3000} />
          <div className="card">
            <h4 className="font-semibold mb-2">Farmer Actions</h4>
            <button className="w-full py-2 rounded-md bg-desert-gold text-black">Request Cold Storage</button>
            <button className="w-full py-2 rounded-md border mt-2">Log Irrigation Event</button>
          </div>
        </div>
      </div>
    </div>
  );
}
