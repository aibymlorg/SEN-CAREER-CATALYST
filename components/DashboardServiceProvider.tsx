
import React, { useState } from 'react';
import { generateAdvantageProfile } from '../geminiService';

const DashboardServiceProvider: React.FC = () => {
  const [notes, setNotes] = useState('');
  const [profile, setProfile] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    if (!notes) return;
    setIsLoading(true);
    try {
      const result = await generateAdvantageProfile(notes);
      setProfile(result || '');
    } catch (error) {
      console.error(error);
      alert('AI Generation failed. Check console.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h3 className="text-lg font-bold mb-4 text-slate-800">Evaluation Toolkit: Advantage Mapper</h3>
        <p className="text-sm text-slate-500 mb-6">Enter interview observations to generate a student's high-level advantage profile using Gemini AI.</p>
        
        <div className="space-y-4">
          <label className="block text-sm font-semibold text-slate-700">Interview Notes & Observations</label>
          <textarea
            className="w-full h-40 p-4 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all text-sm"
            placeholder="e.g., Student demonstrates exceptional focus during repetitive sorting tasks. Highly detail-oriented but prefers non-verbal communication. Needs clear structural boundaries..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
          <button
            onClick={handleGenerate}
            disabled={isLoading || !notes}
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Analyzing with Gemini...
              </>
            ) : 'Generate Advantage Profile'}
          </button>
        </div>
      </div>

      {profile && (
        <div className="bg-indigo-50 p-8 rounded-xl border border-indigo-200 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-bold text-indigo-900 flex items-center gap-2">
              ✨ AI-Generated Advantage Profile
            </h4>
            <span className="text-xs text-indigo-500 italic">Confidence Score: High</span>
          </div>
          <div className="prose prose-indigo max-w-none text-indigo-800 text-sm leading-relaxed whitespace-pre-wrap">
            {profile}
          </div>
          <div className="mt-6 flex gap-3">
            <button className="bg-white text-indigo-600 border border-indigo-200 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-100 transition-all">
              Save to Student Record
            </button>
            <button className="text-indigo-400 text-sm hover:text-indigo-600 underline">
              Regenerate Insight
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardServiceProvider;
