
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { CONFIG, NAVIGATION, ICONS } from './constants';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Pricing from './pages/Pricing';
import RequirementGenerator from './pages/RequirementGenerator';
import RestoBot from './components/RestoBot';

const App: React.FC = () => {
  const [visitorLocation, setVisitorLocation] = useState<string>('');

  useEffect(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        // In a real app, we'd reverse geocode here. 
        // For now, let's just use it to show personalization.
        console.log("Personalizing for coordinates", position.coords);
        setVisitorLocation('Premium Restaurant Owner');
      });
    }
  }, []);

  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans selection:bg-gold selection:text-black">
        <Navbar />
        
        <main className="flex-grow pt-20">
          {visitorLocation && (
            <div className="bg-gold/10 text-gold text-xs text-center py-2 px-4 animate-pulse">
              Welcome back! Personalized solutions for {visitorLocation} in {CONFIG.location}
            </div>
          )}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/generator" element={<RequirementGenerator />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <Footer />
        <RestoBot />

        {/* Floating WhatsApp Action */}
        <a
          href={`https://wa.me/${CONFIG.whatsapp.replace(/\s+/g, '')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-24 right-6 z-40 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform active:scale-95"
        >
          <ICONS.WhatsApp />
        </a>
      </div>
    </Router>
  );
};

export default App;
