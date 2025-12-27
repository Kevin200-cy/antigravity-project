import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { Routes as RoutesPage } from './pages/Routes';
import { Fleet } from './pages/Fleet';
import { Contact } from './pages/Contact';
import { Booking } from './pages/Booking';
import { Login } from './pages/Login';
import { Register } from './pages/Register';

// Scroll to top component
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const AppContent = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-800 bg-white">
      <ScrollToTop />
      <Navbar />
      <main className="flex-grow pt-0">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/nosotros" element={<div className="pt-20"><About /><Services /></div>} />
          <Route path="/servicios" element={<div className="pt-20"><Services /></div>} />
          <Route path="/rutas" element={<div className="pt-20"><RoutesPage /></div>} />
          <Route path="/flota" element={<div className="pt-20"><Fleet /></div>} />
          <Route path="/contacto" element={<div className="pt-20"><Contact /></div>} />
          <Route path="/reserva" element={<div className="pt-20"><Booking /></div>} />
          <Route path="/login" element={<div className="pt-20"><Login /></div>} />
          <Route path="/register" element={<div className="pt-20"><Register /></div>} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}
