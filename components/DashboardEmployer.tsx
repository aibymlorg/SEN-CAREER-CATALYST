
import React, { useState } from 'react';
import { matchStudentToJob, generateESGReport } from '../geminiService';

const DashboardEmployer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'talent' | 'esg'>('talent');
  const [matching, setMatching] = useState(false);
  const [matchResult, setMatchResult] = useState<any>(null);
  const [esgReport, setEsgReport] = useState('');

  const runMatch = async () => {
    setMatching(true);
    try {
      // Mock student profile & job description
      const profile = "Student excels in repetitive tasks, has high precision in data entry, prefers quiet environments, and shows extreme loyalty to routine-based work.";
      const job = "Inventory Associate: Responsibilities include barcode scanning, database updates, and stock shelf organization. Needs someone who values consistency and accuracy.";
      const result = await matchStudentToJob(profile, job);
      setMatchResult(result);
    } catch (e) {
      console.error(e);
    } finally {
      setMatching(false);
    }
  };

  const runESG = async () => {
    setMatching(true);
    try {
      const result = await generateESGReport("3 students placed, 450 total internship hours, 100% completion rate, 2 students offered full-time roles.");
      setEsgReport(result || '');
    } finally {
      setMatching(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex border-b border-slate-200 mb-6">
        <button 
          onClick={() => setActiveTab('talent')}
          className={`px-6 py-3 font-semibold text-sm ${activeTab === 'talent' ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-slate-500'}`}
        >
          Talent Matcher
        </button>
        <button 
          onClick={() => setActiveTab('esg')}
          className={`px-6 py-3 font-semibold text-sm ${activeTab === 'esg' ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-slate-500'}`}
        >
          ESG Report Generator
        </button>
      </div>

      {activeTab === 'talent' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="font-bold mb-4">Active Listings</h3>
            <div className="p-4 border border-indigo-100 bg-indigo-50 rounded-lg">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-indigo-900">Inventory Specialist</h4>
                  <p className="text-xs text-indigo-600">Operations Dept</p>
                </div>
                <span className="text-[10px] bg-indigo-200 px-2 py-0.5 rounded text-indigo-700 font-bold uppercase">Open</span>
              </div>
              <p className="text-xs text-slate-600 mt-3 line-clamp-2">Needs high accuracy for database updates and meticulous physical organization.</p>
              <button 
                onClick={runMatch}
                disabled={matching}
                className="mt-4 w-full bg-indigo-600 text-white py-2 rounded font-bold text-xs hover:bg-indigo-700 transition-all flex justify-center items-center gap-2"
              >
                {matching ? 'AI Scoring...' : '🔍 Find Best Match'}
              </button>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm min-h-[300px] flex flex-col">
            <h3 className="font-bold mb-4">Match Analysis</h3>
            {!matchResult ? (
              <div className="flex-1 flex flex-col items-center justify-center text-slate-400 space-y-2">
                <span className="text-4xl">🤖</span>
                <p className="text-sm">Run the matcher to see AI candidate fits</p>
              </div>
            ) : (
              <div className="animate-in fade-in zoom-in-95 duration-500">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-700 font-black text-xl">
                      {matchResult.score}%
                    </div>
                    <p className="font-bold text-slate-800">Match Score</p>
                  </div>
                </div>
                <div className="bg-amber-50 border border-amber-200 p-3 rounded mb-4 italic text-sm text-amber-800 font-medium">
                  "{matchResult.fitCard}"
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {matchResult.reasoning}
                </p>
                <div className="flex gap-2">
                  <button className="flex-1 bg-green-600 text-white text-xs font-bold py-2 rounded">Schedule Interview</button>
                  <button className="flex-1 bg-slate-100 text-slate-600 text-xs font-bold py-2 rounded">Dismiss</button>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm max-w-4xl mx-auto">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-900">ESG Reporting Suite</h3>
              <p className="text-sm text-slate-500">Convert inclusive employment metrics into professional impact reports.</p>
            </div>
            <button 
              onClick={runESG}
              disabled={matching}
              className="bg-emerald-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-emerald-700 transition-all shadow-md shadow-emerald-100"
            >
              {matching ? 'Drafting Report...' : 'Generate 2024 Draft'}
            </button>
          </div>
          
          <div className="bg-slate-50 rounded-xl p-8 border border-slate-200 min-h-[400px]">
            {esgReport ? (
              <div className="prose prose-slate max-w-none text-sm whitespace-pre-wrap animate-in fade-in slide-in-from-bottom-2">
                {esgReport}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-slate-400 space-y-4">
                <span className="text-5xl opacity-20">📊</span>
                <p className="text-sm italic">Click the button above to synthesize your inclusion data</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardEmployer;
