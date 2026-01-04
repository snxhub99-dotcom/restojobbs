
import React, { useState } from 'react';
import { generateRequirementChecklist } from '../geminiService';
import { CONFIG } from '../constants';

const RequirementGenerator: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    restaurantName: '',
    location: CONFIG.location,
    role: CONFIG.positions[0],
    budget: '₹25,000 - ₹35,000',
    experience: '2-4 Years',
    urgent: false
  });
  const [result, setResult] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const data = await generateRequirementChecklist(formData);
    setResult(data);
    setLoading(false);
  };

  return (
    <div className="py-20 px-4 max-w-7xl mx-auto min-h-screen">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-serif text-5xl gold-gradient-text mb-6 text-center">AI Requirement Generator</h1>
        <p className="text-gray-400 text-center mb-12">Let our AI build a professional hiring checklist and JD in seconds.</p>
        
        {!result ? (
          <form onSubmit={handleSubmit} className="glass p-10 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-400 mb-2">Restaurant Name</label>
                <input 
                  required
                  type="text" 
                  value={formData.restaurantName}
                  onChange={e => setFormData({...formData, restaurantName: e.target.value})}
                  className="w-full bg-white/5 border border-gold/30 rounded-sm p-3 text-white focus:border-gold outline-none"
                  placeholder="e.g. Royal Bistro"
                />
              </div>
              <div>
                <label className="block text-gray-400 mb-2">Role to Fill</label>
                <select 
                  className="w-full bg-white/5 border border-gold/30 rounded-sm p-3 text-white focus:border-gold outline-none"
                  value={formData.role}
                  onChange={e => setFormData({...formData, role: e.target.value})}
                >
                  {CONFIG.positions.map(p => <option key={p} value={p} className="bg-black">{p}</option>)}
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-400 mb-2">Expected Salary Range</label>
                <input 
                  type="text" 
                  value={formData.budget}
                  onChange={e => setFormData({...formData, budget: e.target.value})}
                  className="w-full bg-white/5 border border-gold/30 rounded-sm p-3 text-white focus:border-gold outline-none"
                  placeholder="e.g. ₹30,000 - ₹40,000"
                />
              </div>
              <div>
                <label className="block text-gray-400 mb-2">Experience Level</label>
                <input 
                  type="text" 
                  value={formData.experience}
                  onChange={e => setFormData({...formData, experience: e.target.value})}
                  className="w-full bg-white/5 border border-gold/30 rounded-sm p-3 text-white focus:border-gold outline-none"
                  placeholder="e.g. 5+ Years"
                />
              </div>
            </div>

            <div className="flex items-center">
              <input 
                type="checkbox" 
                id="urgent"
                checked={formData.urgent}
                onChange={e => setFormData({...formData, urgent: e.target.checked})}
                className="w-5 h-5 accent-gold bg-transparent border-gold"
              />
              <label htmlFor="urgent" className="ml-3 text-gray-300">This is an urgent requirement (priority placement)</label>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-gold text-black font-bold rounded-sm transition-all hover:bg-gold-light gold-glow disabled:opacity-50"
            >
              {loading ? 'ANALYZING MARKET DATA...' : 'GENERATE CUSTOM CHECKLIST'}
            </button>
          </form>
        ) : (
          <div className="glass p-10 animate-in fade-in duration-500">
            <div className="flex justify-between items-start mb-8 border-b border-gold/20 pb-6">
              <div>
                <h2 className="text-3xl font-serif text-gold">{result.title}</h2>
                <p className="text-gray-400">{formData.restaurantName} • {formData.location}</p>
              </div>
              <button 
                onClick={() => setResult(null)}
                className="text-gray-500 hover:text-gold transition-colors"
              >
                ← Back to Form
              </button>
            </div>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-gold font-bold uppercase tracking-widest text-sm mb-4">Job Description</h3>
                <p className="text-gray-300 leading-relaxed">{result.jobDescription}</p>
              </div>

              <div>
                <h3 className="text-gold font-bold uppercase tracking-widest text-sm mb-4">Required Skills Checklist</h3>
                <div className="grid md:grid-cols-2 gap-3">
                  {result.requiredSkills.map((skill: string, i: number) => (
                    <div key={i} className="flex items-center space-x-3 text-gray-300">
                      <div className="w-2 h-2 bg-gold rotate-45" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gold/5 p-6 border-l-4 border-gold">
                <h3 className="text-gold font-bold uppercase tracking-widest text-sm mb-4">Suggested Screening Questions</h3>
                <ul className="space-y-4 text-gray-300 italic">
                  {result.screeningQuestions.map((q: string, i: number) => (
                    <li key={i}>"{q}"</li>
                  ))}
                </ul>
              </div>
            </div>

            <button 
              className="w-full mt-10 py-4 border-2 border-gold text-gold font-bold hover:bg-gold hover:text-black transition-all"
              onClick={() => window.print()}
            >
              DOWNLOAD PDF REPORT
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RequirementGenerator;
