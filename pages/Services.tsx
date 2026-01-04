
import React from 'react';

const Services: React.FC = () => {
  const steps = [
    { title: 'Needs Analysis', desc: 'We deep-dive into your restaurant culture and specific skill gaps.' },
    { title: 'Global Sourcing', desc: 'Leveraging our 2,500+ talent pool and verified networks.' },
    { title: 'Elite Screening', desc: 'Practical trade tests and background verification.' },
    { title: 'Shortlisting', desc: 'You receive 3-5 pre-interviewed profiles that actually fit.' },
    { title: 'Placement', desc: 'Onboarding assistance and module-based guarantee starts.' }
  ];

  return (
    <div className="py-20 px-4">
      <section className="max-w-7xl mx-auto mb-32">
        <h1 className="font-serif text-6xl text-center gold-gradient-text mb-20">The Resto Process</h1>
        
        <div className="relative">
          {/* Vertical Line for Mobile */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gold/20 -translate-x-1/2" />
          
          <div className="space-y-24">
            {steps.map((step, i) => (
              <div key={i} className={`relative flex items-center ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 w-8 h-8 bg-black border-2 border-gold rounded-full -translate-x-1/2 z-10 flex items-center justify-center text-gold font-bold text-xs">
                  {i + 1}
                </div>
                
                {/* Content */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-24 text-left md:text-right' : 'md:pl-24 text-left'}`}>
                  <div className="glass p-8 hover:border-gold transition-colors inline-block max-w-md">
                    <h3 className="text-2xl font-serif text-gold mb-4">{step.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Positions */}
      <section className="bg-gold/5 py-24 -mx-4 px-4 border-y border-gold/10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center font-serif text-4xl mb-16 text-white">We Specialize In</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'Head Chefs', 'Pastry Chefs', 'Sommeliers', 'Restaurant Managers',
              'Mixologists', 'Barista Experts', 'Guest Relations', 'Executive Stewards'
            ].map(pos => (
              <div key={pos} className="border border-gold/20 p-6 text-center hover:bg-gold/10 transition-colors">
                <span className="text-gold tracking-widest text-sm uppercase">{pos}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
