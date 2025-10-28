import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Landing from "./components/Landing";
import FarmerPortal from "./components/FarmerPortal";
import AdminDashboard from "./components/AdminDashboard";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="p-6 max-w-6xl mx-auto">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/farmer" element={<FarmerPortal />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </main>
    </div>
  );
}
