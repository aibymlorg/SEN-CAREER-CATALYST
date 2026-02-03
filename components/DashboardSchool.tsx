
import React from 'react';
import { StudentStatus } from '../types';

const MOCK_STUDENTS = [
  { id: '1', name: 'Alex Johnson', school: 'Lincoln High', status: StudentStatus.INITIAL_ASSESSMENT, progress: 20 },
  { id: '2', name: 'Sam Rivera', school: 'Lincoln High', status: StudentStatus.MATCHING, progress: 45 },
  { id: '3', name: 'Casey Smith', school: 'Lincoln High', status: StudentStatus.INTERNSHIP, progress: 75 },
  { id: '4', name: 'Jordan Doe', school: 'Lincoln High', status: StudentStatus.POST_PROGRAM, progress: 100 },
];

const DashboardSchool: React.FC = () => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center">
        <h3 className="text-lg font-bold text-slate-800 text-sm font-medium">Student Pipeline Management</h3>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700">
          + Add New Student
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider font-semibold">
            <tr>
              <th className="px-6 py-4">Student Name</th>
              <th className="px-6 py-4">Current Status</th>
              <th className="px-6 py-4">Pipeline Progress</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {MOCK_STUDENTS.map((student) => (
              <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-xs">
                      {student.name.charAt(0)}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-900">{student.name}</div>
                      <div className="text-xs text-slate-500">{student.school}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter ${
                    student.status === StudentStatus.INTERNSHIP ? 'bg-green-100 text-green-700' :
                    student.status === StudentStatus.MATCHING ? 'bg-amber-100 text-amber-700' :
                    'bg-slate-100 text-slate-600'
                  }`}>
                    {student.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-indigo-500 h-full transition-all duration-1000" 
                      style={{ width: `${student.progress}%` }}
                    ></div>
                  </div>
                  <span className="text-[10px] text-slate-400 mt-1 block">{student.progress}% Complete</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">View File</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DashboardSchool;
