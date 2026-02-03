
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const data = [
  { name: 'Jan', placements: 45, budget: 120 },
  { name: 'Feb', placements: 52, budget: 135 },
  { name: 'Mar', placements: 48, budget: 110 },
  { name: 'Apr', placements: 61, budget: 150 },
  { name: 'May', placements: 55, budget: 140 },
  { name: 'Jun', placements: 67, budget: 165 },
];

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444'];

const DashboardFunding: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Placements', val: '328', change: '+12%', color: 'indigo' },
          { label: 'Avg Retention', val: '88%', change: '+3%', color: 'emerald' },
          { label: 'Budget Utilization', val: '$1.2M', change: 'On Track', color: 'amber' },
          { label: 'Active Service Orgs', val: '14', change: 'Stable', color: 'rose' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
            <div className="flex items-end justify-between mt-2">
              <span className="text-3xl font-bold text-slate-900">{stat.val}</span>
              <span className="text-xs font-semibold px-2 py-1 rounded bg-slate-50 text-slate-600">{stat.change}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold mb-6 text-slate-800">Placement Trends</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip />
                <Bar dataKey="placements" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold mb-6 text-slate-800">Budget Breakdown by Sector</h3>
          <div className="h-64 flex flex-col md:flex-row items-center justify-around">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: 'Hospitality', value: 400 },
                    { name: 'IT & Data', value: 300 },
                    { name: 'Manufacturing', value: 300 },
                    { name: 'Admin', value: 200 },
                  ]}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2">
              {['Hospitality', 'IT & Data', 'Manufacturing', 'Admin'].map((sector, i) => (
                <div key={i} className="flex items-center gap-2 text-sm">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }}></span>
                  <span className="text-slate-600 font-medium">{sector}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardFunding;
