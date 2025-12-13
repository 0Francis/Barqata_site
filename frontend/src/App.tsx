import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './hooks/useAuth';
import { DataProvider } from './providers/DataProvider';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { FarmerDashboard } from './pages/FarmerDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { Sensors } from './pages/Sensors';
import { Settings } from './pages/Settings';
import { Contact } from './pages/Contact';
import { ProtectedRoute } from './components/ProtectedRoute';

// APP_MODE: Set to true for demo with simulated data, false for production with real API
const DEMO_MODE = true;

function App() {
  return (
    <AuthProvider>
      <DataProvider demoMode={DEMO_MODE}>
        <div className="min-h-screen bg-barqata-clean-white flex flex-col">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              {/* Public routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/contact" element={<Contact />} />

              {/* TEMPORARY: Demo routes - direct access without auth for investor demo */}
              <Route path="/admin-dashboard" element={<AdminDashboard />} />
              <Route path="/farmer-dashboard" element={<FarmerDashboard />} />
              <Route path="/demo-sensors" element={<Sensors />} />
              <Route path="/demo-settings" element={<Settings />} />

              {/* Protected routes - kept for future use after demo */}
              <Route 
                path="/dashboard" 
                element={
                  <ProtectedRoute requiredRole="FARMER">
                    <FarmerDashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/admin" 
                element={
                  <ProtectedRoute requiredRole="ADMIN">
                    <AdminDashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/sensors" 
                element={
                  <ProtectedRoute>
                    <Sensors />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/settings" 
                element={
                  <ProtectedRoute>
                    <Settings />
                  </ProtectedRoute>
                } 
              />

              {/* Redirect unknown routes to home */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;