
import React, { useState } from 'react';
import { CONFIG } from '../constants';

const Contact: React.FC = () => {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const nextStep = () => setStep(prev => Math.min(prev + 1, 3));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  return (
    <div className="py-20 px-4 max-w-4xl mx-auto min-h-[70vh]">
      <div className="text-center mb-16">
        <h1 className="font-serif text-5xl gold-gradient-text mb-6">Begin Your Search</h1>
        <p className="text-gray-400">Tell us about your requirements and our experts will reach out within 24 hours.</p>
      </div>

      <div className="glass p-10 relative">
        {!submitted ? (
          <>
            {/* Progress Bar */}
            <div className="flex justify-between mb-12 relative">
              <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gold/10 -translate-y-1/2 z-0" />
              {[1, 2, 3].map(s => (
                <div 
                  key={s} 
                  className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                    step >= s ? 'bg-gold text-black shadow-lg shadow-gold/20' : 'bg-royal border border-gold/20 text-gray-500'
                  }`}
                >
                  {s}
                </div>
              ))}
            </div>

            <form onSubmit={(e) => { e.preventDefault(); if(step < 3) nextStep(); else setSubmitted(true); }}>
              {step === 1 && (
                <div className="space-y-6 animate-in slide-in-from-right duration-300">
                  <h3 className="text-2xl font-serif text-gold mb-4">Establishment Details</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-400 mb-2">Restaurant/Café Name</label>
                      <input required type="text" className="w-full bg-white/5 border border-gold/20 p-3 rounded-sm outline-none focus:border-gold" />
                    </div>
                    <div>
                      <label className="block text-gray-400 mb-2">Business Email</label>
                      <input required type="email" className="w-full bg-white/5 border border-gold/20 p-3 rounded-sm outline-none focus:border-gold" />
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6 animate-in slide-in-from-right duration-300">
                  <h3 className="text-2xl font-serif text-gold mb-4">Requirement Details</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-400 mb-2">Positions Needed</label>
                      <select className="w-full bg-white/5 border border-gold/20 p-3 rounded-sm outline-none focus:border-gold">
                        {CONFIG.positions.map(p => <option key={p} className="bg-black">{p}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-gray-400 mb-2">Quantity</label>
                      <input type="number" min="1" defaultValue="1" className="w-full bg-white/5 border border-gold/20 p-3 rounded-sm outline-none focus:border-gold" />
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6 animate-in slide-in-from-right duration-300">
                  <h3 className="text-2xl font-serif text-gold mb-4">Preferred Module</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 border border-gold/30 rounded-sm hover:bg-gold/5 cursor-pointer">
                      <div className="font-bold">Standard</div>
                      <div className="text-xs text-gray-500">50% Fee • 45 Day Replacement</div>
                    </div>
                    <div className="p-4 border border-gold/30 rounded-sm hover:bg-gold/5 cursor-pointer">
                      <div className="font-bold">Extended</div>
                      <div className="text-xs text-gray-500">100% Fee • 90 Day Replacement</div>
                    </div>
                  </div>
                  <textarea rows={4} className="w-full bg-white/5 border border-gold/20 p-3 rounded-sm outline-none focus:border-gold" placeholder="Any additional requirements?"></textarea>
                </div>
              )}

              <div className="flex justify-between mt-12 pt-8 border-t border-gold/10">
                <button 
                  type="button"
                  onClick={prevStep}
                  disabled={step === 1}
                  className="px-8 py-3 text-gray-400 hover:text-gold disabled:opacity-0 transition-all"
                >
                  Back
                </button>
                <button 
                  type="submit"
                  className="px-12 py-3 bg-gold text-black font-bold rounded-sm hover:bg-gold-light gold-glow transition-all"
                >
                  {step === 3 ? 'REQUEST CONSULTATION' : 'CONTINUE'}
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="text-center py-20 animate-in zoom-in duration-500">
            <div className="w-20 h-20 border-2 border-gold rounded-full flex items-center justify-center mx-auto mb-8 text-gold text-3xl">✓</div>
            <h2 className="text-3xl font-serif text-gold mb-4">Request Received</h2>
            <p className="text-gray-400">Our senior recruitment officer will contact you shortly.</p>
            <button 
              onClick={() => setSubmitted(false)}
              className="mt-8 text-gold hover:underline"
            >
              Submit another request
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Contact;
