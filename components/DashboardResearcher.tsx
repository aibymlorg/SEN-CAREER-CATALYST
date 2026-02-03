
import React from 'react';

const DashboardResearcher: React.FC = () => {
  const MOCK_RESEARCH_DATA = Array.from({ length: 8 }).map((_, i) => ({
    id: `HASH-${Math.random().toString(36).substring(7).toUpperCase()}`,
    maskedName: `STU-ID-${1000 + i}`,
    sector: ['IT', 'Hospitality', 'Service'][Math.floor(Math.random() * 3)],
    duration: `${Math.floor(Math.random() * 12) + 1} months`,
    outcome: ['Permanent Role', 'Further Ed', 'Seeking Match'][Math.floor(Math.random() * 3)],
    anomalyScore: (Math.random() * 0.1).toFixed(4),
  }));

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border border-amber-200 p-4 rounded-lg flex items-center gap-3">
        <span className="text-xl">🛡️</span>
        <div>
          <h4 className="text-sm font-bold text-amber-900 uppercase tracking-wide">Data Masking Active</h4>
          <p className="text-xs text-amber-700">All PII (Personally Identifiable Information) has been hashed. You are viewing a research-ready de-identified dataset.</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h3 className="text-lg font-bold text-slate-800">Longitudinal Data Access</h3>
          <div className="flex gap-2">
            <button className="bg-slate-100 text-slate-700 px-3 py-1.5 rounded text-xs font-bold hover:bg-slate-200">Export CSV</button>
            <button className="bg-indigo-600 text-white px-3 py-1.5 rounded text-xs font-bold hover:bg-indigo-700">Run Trend Analysis</button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-[10px] uppercase tracking-wider font-black">
              <tr>
                <th className="px-6 py-4">Global Identifier</th>
                <th className="px-6 py-4">Placement Sector</th>
                <th className="px-6 py-4">Tenure</th>
                <th className="px-6 py-4">Status Outcome</th>
                <th className="px-6 py-4">Data Integrity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_RESEARCH_DATA.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-mono text-[10px] bg-slate-100 px-2 py-0.5 rounded text-slate-500">{row.id}</span>
                  </td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-700">{row.sector}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{row.duration}</td>
                  <td className="px-6 py-4">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                      {row.outcome}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                      <span className="text-[10px] text-slate-400 font-mono">σ {row.anomalyScore}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardResearcher;
