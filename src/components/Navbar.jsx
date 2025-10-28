import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
        <Link to="/" className="flex items-center gap-3">
          <img src="/BarqataLogo3.0.png" alt="Barqata" className="h-10 w-10 object-contain" />
          <div>
            <div className="text-lg font-semibold">BARQATA</div>
            <div className="text-xs text-gray-500 -mt-1">Solar-powered micro-enterprise hub</div>
          </div>
        </Link>
        <nav className="flex gap-3">
          <Link to="/farmer" className="px-3 py-2 rounded-md border border-gray-200 hover:bg-gray-50">Farmer Portal</Link>
          <Link to="/admin" className="px-3 py-2 rounded-md bg-solar-green text-white hover:opacity-90">Admin Dashboard</Link>
        </nav>
      </div>
    </header>
  );
}
