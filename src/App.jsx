import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Register from './pages/Register';
import Login from './pages/Login';
import Appointments from './pages/Appointments';
import Telemedicine from './pages/Telemedicine';
import Medications from './pages/Medications';
import Vitals from './pages/Vitals';
import Map from './pages/Map';

const ProtectedRoute = () => {
  const isAuthenticated = localStorage.getItem('touchmed_authenticated') === 'true';
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="appointments" element={<Appointments />} />
            <Route path="telemedicine" element={<Telemedicine />} />
            <Route path="medications" element={<Medications />} />
            <Route path="vitals" element={<Vitals />} />
            <Route path="map" element={<Map />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
