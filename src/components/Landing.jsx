import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <section className="text-gray-700">
      <div className="grid md:grid-cols-2 gap-8 items-center">
          <h1 className="text-4xl font-bold mb-4">Powering ASAL Agriculture with Solar Innovation</h1>
        <div>
          <p className="mb-4 text-lg">
            BARQATA’s Solar-Powered Micro-Enterprise Hub provides irrigation, cold storage, and sensor-driven insights — made accessible through a PAYG model.
          </p>
          <div className="flex gap-3">
            <Link to="/farmer" className="px-5 py-3 bg-solar-green text-white rounded-lg">Open Farmer Portal</Link>
            <Link to="/admin" className="px-5 py-3 border border-desert-gold rounded-lg">Open Admin Dashboard</Link>
          </div>
        </div>
        <div className="bg-white shadow rounded-lg p-6 card">
          <h3 className="font-semibold mb-3">Merti Pilot - Snapshot</h3>
          <ul className="list-disc list-inside space-y-2 text-sm text-gray-600">
            <li>Site: 7-acre pilot farm on Ewaso Ng'iro</li>
            <li>Sensors: soil moisture, temperature, pump status</li>
            <li>Services: shared cold storage, irrigation scheduling</li>
            <li>Demo-ready: simulated sensor feed for investor showcase</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
