import React from "react";
import { FARMERS } from "../data/mockSensors";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import SensorPanel from "./SensorPanel";

// simple mock data for charts
const irrigationSeries = [
  { day: "20 Oct", value: 5 },
  { day: "21 Oct", value: 8 },
  { day: "22 Oct", value: 4 },
  { day: "23 Oct", value: 10 },
  { day: "24 Oct", value: 6 },
  { day: "25 Oct", value: 7 }
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <div className="card">
          <div className="text-sm text-gray-500">Total Farmers</div>
          <div className="text-2xl font-semibold">{FARMERS.length}</div>
        </div>
        <div className="card">
          <div className="text-sm text-gray-500">Active Irrigations</div>
          <div className="text-2xl font-semibold">3</div>
        </div>
        <div className="card">
          <div className="text-sm text-gray-500">Storage Used (kg)</div>
          <div className="text-2xl font-semibold">{FARMERS.reduce((s,f)=>s+f.storageUsedKg,0)}</div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="card">
          <h4 className="font-semibold mb-3">Irrigation Activity (last 7 days)</h4>
          <div style={{ width: "100%", height: 240 }}>
            <ResponsiveContainer>
              <LineChart data={irrigationSeries}>
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="#16A34A" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h4 className="font-semibold mb-3">Farmers</h4>
          <table className="w-full text-sm">
            <thead className="text-left text-gray-500">
              <tr><th>Name</th><th>Location</th><th>Storage (kg)</th></tr>
            </thead>
            <tbody>
              {FARMERS.map(f => (
                <tr key={f.id} className="border-t">
                  <td className="py-2">{f.name}</td>
                  <td>{f.location}</td>
                  <td>{f.storageUsedKg}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <SensorPanel pollInterval={5000} />
    </div>
  );
}
