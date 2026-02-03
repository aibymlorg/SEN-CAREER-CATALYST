
import React from 'react';
import { UserRole } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentRole, onRoleChange }) => {
  const roles = [
    { id: UserRole.FUNDING_ORG, label: 'Funding Org', icon: '🏦' },
    { id: UserRole.SERVICE_PROVIDER, label: 'Service Provider', icon: '🛠️' },
    { id: UserRole.SCHOOL, label: 'School Admin', icon: '🏫' },
    { id: UserRole.EMPLOYER, label: 'Employer Portal', icon: '💼' },
    { id: UserRole.RESEARCHER, label: 'Research Lab', icon: '🔬' },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-indigo-900 text-white flex flex-col p-6 shadow-xl z-10">
        <div className="mb-10">
          <h1 className="text-xl font-bold tracking-tight">CAREER CATALYST</h1>
          <p className="text-indigo-300 text-xs mt-1">SEN Multi-Portal Ecosystem</p>
        </div>

        <nav className="flex-1 space-y-2">
          {roles.map((role) => (
            <button
              key={role.id}
              onClick={() => onRoleChange(role.id)}
              className={`w-full text-left px-4 py-3 rounded-lg transition-all flex items-center space-x-3 ${
                currentRole === role.id 
                  ? 'bg-indigo-700 text-white shadow-inner' 
                  : 'text-indigo-200 hover:bg-indigo-800'
              }`}
            >
              <span>{role.icon}</span>
              <span className="font-medium text-sm">{role.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-indigo-800 text-indigo-400 text-xs">
          <p>© 2024 SEN Catalyst</p>
          <p className="mt-1 flex items-center gap-1">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            Zero-Knowledge Enclave Active
          </p>
          <p className="mt-2">Powered by <a href="https://AIbyML.com" target="_blank" rel="noopener noreferrer" className="text-indigo-300 hover:text-white underline">AIbyML.com</a></p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-slate-50">
        <header className="flex justify-between items-center mb-8 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div>
            <h2 className="text-lg font-semibold text-slate-800">
              {roles.find(r => r.id === currentRole)?.label} Dashboard
            </h2>
            <p className="text-sm text-slate-500">Welcome back, Administrator</p>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded font-bold">RBAC Level: SECURE</span>
            <div className="w-10 h-10 bg-slate-200 rounded-full"></div>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
};

export default Layout;
