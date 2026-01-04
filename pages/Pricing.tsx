
import React, { useState } from 'react';
import { CONFIG } from '../constants';

const Pricing: React.FC = () => {
  const [salary, setSalary] = useState<number>(25000);
  const [activeModule, setActiveModule] = useState<'module1' | 'module2'>('module1');

  const calculateFee = () => {
    const percentage = activeModule === 'module1' ? 0.5 : 1.0;
    return salary * percentage;
  };

  return (
    <div className="py-20 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="font-serif text-5xl gold-gradient-text mb-6">Investment Modules</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">Transparent pricing designed to fit your operational scale and replacement needs.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 mb-20">
        {/* Module 1 */}
        <div 
          className={`glass p-10 cursor-pointer transition-all ${activeModule === 'module1' ? 'border-gold shadow-2xl scale-105' : 'opacity-60 grayscale hover:opacity-100'}`}
          onClick={() => setActiveModule('module1')}
        >
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gold">{CONFIG.module1.name}</h2>
              <p className="text-gray-500">Fast & Efficient</p>
            </div>
            <div className="text-4xl font-serif font-bold text-gold">{CONFIG.module1.fee}</div>
          </div>
          <ul className="space-y-4 mb-10">
            {['Standard Screening', 'Replacement for 45 Days', 'Verified Background Check', 'Email Support'].map((item, i) => (
              <li key={i} className="flex items-center text-gray-300">
                <span className="text-gold mr-3">✓</span> {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Module 2 */}
        <div 
          className={`glass p-10 cursor-pointer transition-all ${activeModule === 'module2' ? 'border-gold shadow-2xl scale-105' : 'opacity-60 grayscale hover:opacity-100'}`}
          onClick={() => setActiveModule('module2')}
        >
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gold">{CONFIG.module2.name}</h2>
              <p className="text-gray-500">Total Peace of Mind</p>
            </div>
            <div className="text-4xl font-serif font-bold text-gold">{CONFIG.module2.fee}</div>
          </div>
          <ul className="space-y-4 mb-10">
            {['In-depth Profiling', 'Extended 90 Day Guarantee', 'Free Unlimited Replacements', 'Priority Handoff'].map((item, i) => (
              <li key={i} className="flex items-center text-gray-300">
                <span className="text-gold mr-3">✓</span> {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Smart Calculator */}
      <div className="max-w-3xl mx-auto glass p-10">
        <h3 className="font-serif text-3xl gold-gradient-text mb-8 text-center">Smart Fee Calculator</h3>
        <div className="space-y-8">
          <div>
            <label className="block text-gray-400 mb-4 text-sm uppercase tracking-widest">Candidate Monthly Salary (INR)</label>
            <input 
              type="range" 
              min="10000" 
              max="150000" 
              step="5000"
              value={salary}
              onChange={(e) => setSalary(Number(e.target.value))}
              className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-gold"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-2">
              <span>₹10,000</span>
              <span className="text-gold font-bold text-lg">₹{salary.toLocaleString()}</span>
              <span>₹1,50,000</span>
            </div>
          </div>
          
          <div className="pt-8 border-t border-gold/20 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <div className="text-gray-500 text-sm uppercase">Estimated One-Time Fee</div>
              <div className="text-5xl font-serif font-bold text-gold">₹{calculateFee().toLocaleString()}</div>
            </div>
            <button className="w-full md:w-auto px-8 py-4 bg-gold text-black font-bold gold-glow">
              RESERVE NOW
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
