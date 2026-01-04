
import React from 'react';
import { Link } from 'react-router-dom';
import { CONFIG, NAVIGATION } from '../constants';

const Footer: React.FC = () => {
  const socialLinks = [
    { name: 'Facebook', url: 'https://www.facebook.com/share/16PGnPRDFb/?mibextid=qi2Omg' },
    { name: 'Instagram', url: 'https://instagram.com/jobsresto.india' },
    { name: 'LinkedIn', url: 'https://linkedin.com/in/resto-jobs-b3a031238' },
    { name: 'WhatsApp Channel', url: CONFIG.whatsapp_channel },
    { name: 'YouTube', url: CONFIG.youtube_channel },
  ];

  return (
    <footer className="bg-black border-t border-gold/20 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="inline-block mb-6">
            <span className="font-serif text-3xl gold-gradient-text font-bold tracking-tighter">RESTO JOBS</span>
          </Link>
          <p className="text-gray-500 max-w-sm mb-8">
            Providing premium manpower solutions for India's finest restaurants, cafes, and hotels since 2018. 
            Quality talent, guaranteed.
          </p>
          <div className="flex flex-wrap gap-4">
            {socialLinks.map(social => (
              <a 
                key={social.name} 
                href={social.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-gold transition-colors text-sm border border-gold/10 px-3 py-1 rounded-sm hover:border-gold/30"
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-gold font-bold mb-6 uppercase tracking-widest text-sm">Navigation</h4>
          <ul className="space-y-4">
            {NAVIGATION.map(nav => (
              <li key={nav.name}>
                <Link to={nav.path} className="text-gray-400 hover:text-white transition-colors">{nav.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-gold font-bold mb-6 uppercase tracking-widest text-sm">Concierge</h4>
          <ul className="space-y-4 text-gray-400">
            <li>{CONFIG.whatsapp}</li>
            <li>{CONFIG.email}</li>
            <li className="text-xs leading-relaxed">{CONFIG.location}</li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 pt-8 border-t border-gold/5 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
        <p>© 2025 {CONFIG.company_name}. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-gold transition-colors">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
