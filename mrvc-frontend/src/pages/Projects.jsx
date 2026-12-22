import React, { useState } from 'react';
import { Plus, Search, Eye, Calendar, Building2, FolderOpen } from 'lucide-react';
import { mockProjects } from '../data/mockData.js';

const statusColors = {
  Active: 'badge-green', 'On Hold': 'badge-yellow', Completed: 'badge-blue', Tendered: 'badge-gray'
};

export default function Projects() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const statuses = ['All','Active','On Hold','Completed','Tendered'];
  const filtered = mockProjects.filter(p =>
    (filter === 'All' || p.status === filter) &&
    (p.name.toLowerCase().includes(search.toLowerCase()) ||
     p.contractor.toLowerCase().includes(search.toLowerCase()) ||
     p.code.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="p-6 space-y-5">
      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { l:'Total Projects', v:mockProjects.length, bg:'bg-white', tc:'text-gray-800', icon:FolderOpen },
          { l:'Active',         v:mockProjects.filter(p=>p.status==='Active').length, bg:'bg-white', tc:'text-green-700', icon:FolderOpen },
          { l:'On Hold',        v:mockProjects.filter(p=>p.status==='On Hold').length, bg:'bg-white', tc:'text-yellow-700', icon:FolderOpen },
          { l:'Completed',      v:mockProjects.filter(p=>p.status==='Completed').length, bg:'bg-white', tc:'text-blue-700', icon:FolderOpen },
        ].map(c=>(
          <div key={c.l} className={`${c.bg} rounded-xl p-4 border border-gray-100 shadow-sm`}>
            <div className="flex items-center justify-between">
              <p className="text-xs text-gray-500">{c.l}</p>
              <c.icon size={18} className={c.tc}/>
            </div>
            <p className={`text-3xl font-bold ${c.tc}`}>{c.v}</p>
          </div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap gap-3 items-center justify-between">
        <div className="flex gap-2 flex-wrap">
          {statuses.map(s=>(
            <button key={s} onClick={()=>setFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${filter===s?'bg-blue-600 text-white':'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
              {s}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search projects..." className="input pl-8 w-56"/>
          </div>
          <button className="btn-primary flex items-center gap-2"><Plus size={15}/>New Project</button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.length === 0 && <div className="card col-span-full text-center text-gray-500 py-8">No projects available.</div>}
        {filtered.map(p=>(
          <div key={p.id} className="card hover:shadow-md transition-shadow cursor-pointer" onClick={()=>setSelected(p)}>
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="flex items-center gap-1.5 text-xs font-mono text-blue-600 font-semibold"><FolderOpen size={14}/>{p.code}</p>
                <h3 className="font-semibold text-gray-800 mt-0.5 leading-snug">{p.name}</h3>
              </div>
              <span className={statusColors[p.status]}>{p.status}</span>
            </div>
            <p className="text-xs text-gray-500 mb-3 line-clamp-2">{p.description}</p>

            <div className="mb-3">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-gray-500">Progress</span>
                <span className="font-semibold text-gray-700">{p.progress}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className={`h-2 rounded-full ${p.status==='On Hold'?'bg-orange-400':p.status==='Completed'?'bg-green-500':'bg-blue-500'}`}
                  style={{width:`${p.progress}%`}}/>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="bg-gray-50 rounded-lg p-2">
                <p className="text-xs text-gray-500">Budget</p>
                <p className="text-sm font-bold text-gray-800">₹{p.budget} L</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-2">
                <p className="text-xs text-gray-500">Spent</p>
                <p className="text-sm font-bold text-blue-600">₹{p.spent} L</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-gray-100">
              <div className="flex items-center gap-1 text-xs text-gray-500"><Building2 size={12}/>{p.division}</div>
              <div className="flex items-center gap-1 text-xs text-gray-500"><Calendar size={12}/>{p.endDate}</div>
              <Eye size={15} className="text-blue-500"/>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={()=>setSelected(null)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-6 space-y-4" onClick={e=>e.stopPropagation()}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-mono text-blue-600 font-semibold">{selected.code}</p>
                <h2 className="text-xl font-bold text-gray-800">{selected.name}</h2>
              </div>
              <button onClick={()=>setSelected(null)} className="text-gray-400 hover:text-gray-700 text-2xl">&times;</button>
            </div>
            <p className="text-sm text-gray-600">{selected.description}</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[
                {l:'Contractor', v:selected.contractor},{l:'Division', v:selected.division},
                {l:'Section', v:selected.section},{l:'Start Date', v:selected.startDate},
                {l:'End Date', v:selected.endDate},{l:'Status', v:selected.status},
              ].map(f=>(
                <div key={f.l} className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500">{f.l}</p>
                  <p className="text-sm font-semibold text-gray-800 mt-0.5">{f.v}</p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-blue-50 rounded-lg p-3 text-center"><p className="text-xs text-blue-600">Budget</p><p className="text-lg font-bold text-blue-800">₹{selected.budget} L</p></div>
              <div className="bg-green-50 rounded-lg p-3 text-center"><p className="text-xs text-green-600">Spent</p><p className="text-lg font-bold text-green-800">₹{selected.spent} L</p></div>
              <div className="bg-purple-50 rounded-lg p-3 text-center"><p className="text-xs text-purple-600">Progress</p><p className="text-lg font-bold text-purple-800">{selected.progress}%</p></div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1"><span className="text-gray-500">Overall Completion</span><span className="font-semibold">{selected.progress}%</span></div>
              <div className="w-full bg-gray-100 rounded-full h-3">
                <div className="h-3 rounded-full bg-blue-500" style={{width:`${selected.progress}%`}}/>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
