import React, { useState } from 'react';
import { Search, Plus, Mail, Phone, BriefcaseBusiness } from 'lucide-react';
import { mockEmployees } from '../data/mockData.js';

const badge = {
  Active: 'badge-green',
  'On Leave': 'badge-yellow',
  Inactive: 'badge-gray',
};

export default function HR() {
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('All');

  const departments = ['All', ...new Set(mockEmployees.map((e) => e.department))];
  const filtered = mockEmployees.filter(
    (e) =>
      (department === 'All' || e.department === department) &&
      (e.name.toLowerCase().includes(search.toLowerCase()) ||
        e.empCode.toLowerCase().includes(search.toLowerCase()) ||
        e.designation.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="p-6 space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { l: 'Total Employees', v: mockEmployees.length, bg: 'bg-white', tc: 'text-gray-800', icon: BriefcaseBusiness },
          { l: 'Active', v: mockEmployees.filter((e) => e.status === 'Active').length, bg: 'bg-white', tc: 'text-green-700', icon: BriefcaseBusiness },
          { l: 'On Leave', v: mockEmployees.filter((e) => e.status === 'On Leave').length, bg: 'bg-white', tc: 'text-yellow-700', icon: BriefcaseBusiness },
          { l: 'Departments', v: departments.length - 1, bg: 'bg-white', tc: 'text-blue-700', icon: BriefcaseBusiness },
        ].map((c) => (
          <div key={c.l} className={`${c.bg} rounded-xl p-4 border border-gray-100 shadow-sm`}>
            <div className="flex items-center justify-between">
              <p className="text-xs text-gray-500">{c.l}</p>
              <c.icon size={18} className={c.tc}/>
            </div>
            <p className={`text-2xl font-bold ${c.tc}`}>{c.v}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3 items-center justify-between">
        <div className="flex gap-2 flex-wrap">
          {departments.map((d) => (
            <button
              key={d}
              onClick={() => setDepartment(d)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                department === d
                  ? 'bg-blue-600 text-white'
                  : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {d}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search employees..."
              className="input pl-8 w-56"
            />
          </div>
          <button className="btn-primary flex items-center gap-2">
            <Plus size={15} /> Add Employee
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.length === 0 && <div className="card col-span-full text-center text-gray-500 py-8">No employees available.</div>}
        {filtered.map((e) => (
          <div key={e.id} className="card hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-sm font-bold text-blue-700">
                  {e.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                </div>
                <div>
                  <p className="flex items-center gap-1.5 text-xs font-mono text-blue-600 font-semibold"><BriefcaseBusiness size={13}/>{e.empCode}</p>
                  <h3 className="font-semibold text-gray-800 leading-snug">{e.name}</h3>
                  <p className="text-xs text-gray-500">{e.designation}</p>
                </div>
              </div>
              <span className={badge[e.status] || 'badge-gray'}>{e.status}</span>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-3 text-xs">
              <div className="bg-gray-50 rounded-lg p-2"><p className="text-gray-400">Department</p><p className="font-medium text-gray-700">{e.department}</p></div>
              <div className="bg-gray-50 rounded-lg p-2"><p className="text-gray-400">Leave Balance</p><p className="font-bold text-gray-700">{e.leaveBalance} days</p></div>
              <div className="bg-gray-50 rounded-lg p-2 col-span-2"><p className="text-gray-400">Project / Location</p><p className="font-medium text-gray-700">{e.project}</p></div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-xs text-gray-500">
              <span className="flex items-center gap-1"><Mail size={12} /> {e.email}</span>
              <span className="flex items-center gap-1"><Phone size={12} /> {e.phone}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
