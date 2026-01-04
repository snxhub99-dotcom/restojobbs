
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CONFIG } from '../constants';

const Home: React.FC = () => {
  const [displayText, setDisplayText] = useState('');
  const fullTagline = CONFIG.tagline;

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setDisplayText(fullTagline.slice(0, i));
      i++;
      if (i > fullTagline.length) clearInterval(timer);
    }, 50) as any;
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center text-center px-4">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black z-10" />
          <img 
            src="https://picsum.photos/1920/1080?grayscale&blur=2" 
            className="w-full h-full object-cover opacity-30"
            alt="Hospitality background"
          />
        </div>
        
        <div className="relative z-20 max-w-4xl mx-auto">
          <div className="mb-8 inline-block p-4 border-2 border-gold rotate-3 hover:rotate-0 transition-transform bg-black">
            <h1 className="font-serif text-5xl md:text-8xl font-bold gold-gradient-text tracking-tighter">
              RESTO JOBS
            </h1>
          </div>
          <h2 className="text-2xl md:text-4xl font-light mb-8 text-gray-300 min-h-[1.5em]">
            {displayText}<span className="animate-pulse">|</span>
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact" className="w-full sm:w-auto px-10 py-4 bg-gold text-black font-bold text-lg rounded-sm hover:scale-105 transition-all gold-glow">
              HIRE TALENT
            </Link>
            <Link to="/pricing" className="w-full sm:w-auto px-10 py-4 border border-gold text-gold font-bold text-lg rounded-sm hover:bg-gold/10 transition-all">
              VIEW MODULES
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-black border-y border-gold/10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Placements', val: '2,500+' },
            { label: 'Clients', val: '450+' },
            { label: 'Success Rate', val: '98%' },
            { label: 'Avg Time', val: '7 Days' },
          ].map((stat, i) => (
            <div key={i} className="text-center group">
              <div className="text-4xl md:text-6xl font-serif font-bold text-gold mb-2 group-hover:scale-110 transition-transform">{stat.val}</div>
              <div className="text-gray-500 uppercase tracking-widest text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Cards */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <h2 className="text-center font-serif text-4xl md:text-5xl gold-gradient-text mb-16">Unparalleled Quality</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {CONFIG.services.map((service, i) => (
            <div key={i} className="glass p-8 group hover:bg-gold/5 transition-all">
              <div className="w-12 h-12 border border-gold/40 flex items-center justify-center text-gold font-serif text-2xl mb-6 group-hover:bg-gold group-hover:text-black transition-colors">
                {i + 1}
              </div>
              <h3 className="text-xl font-bold mb-4">{service}</h3>
              <p className="text-gray-400">Customized recruitment strategies tailored specifically for the high-end hospitality sector in Bengaluru.</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 text-center">
        <div className="glass max-w-5xl mx-auto p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 blur-3xl" />
          <h2 className="font-serif text-4xl mb-6">Ready to scale your restaurant?</h2>
          <p className="text-gray-400 mb-10 max-w-2xl mx-auto">Join the 450+ restaurants that trust Resto Jobs for their premium manpower requirements.</p>
          <Link to="/generator" className="inline-block px-12 py-4 border-2 border-gold text-gold font-bold hover:bg-gold hover:text-black transition-all">
            GENERATE RECRUITMENT PLAN
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
