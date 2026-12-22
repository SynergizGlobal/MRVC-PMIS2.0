import React, { useState } from 'react';
import { mockContracts } from '../data/mockData.js';
import { FileSignature } from 'lucide-react';

const badge = {
  Active:'badge-green', Completed:'badge-blue', Terminated:'badge-red', 'Under Review':'badge-yellow'
};

export default function Contracts() {
  const [filter, setFilter] = useState('All');
  const statuses = ['All','Active','Completed','Under Review','Terminated'];
  const filtered = mockContracts.filter(c => filter==='All' || c.status===filter);

  return (
    <div className="p-6 space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          {l:'Total Contracts', v:mockContracts.length, bg:'bg-white', tc:'text-gray-800', icon:FileSignature},
          {l:'Active',          v:mockContracts.filter(c=>c.status==='Active').length, bg:'bg-white', tc:'text-green-700', icon:FileSignature},
          {l:'Completed',       v:mockContracts.filter(c=>c.status==='Completed').length, bg:'bg-white', tc:'text-blue-700', icon:FileSignature},
          {l:'Total Value (₹L)', v:mockContracts.reduce((s,c)=>s+c.contractValue,0).toLocaleString('en-IN'), bg:'bg-white', tc:'text-purple-700', icon:FileSignature},
        ].map(c=>(
          <div key={c.l} className={`${c.bg} rounded-xl p-4 border border-gray-100 shadow-sm`}>
            <div className="flex items-center justify-between">
              <p className="text-xs text-gray-500">{c.l}</p>
              <c.icon size={18} className={c.tc}/>
            </div>
            <p className={`text-2xl font-bold ${c.tc}`}>{c.v}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-2 flex-wrap">
        {statuses.map(s=>(
          <button key={s} onClick={()=>setFilter(s)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${filter===s?'bg-blue-600 text-white':'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
            {s}
          </button>
        ))}
      </div>

      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                {['Contract No.','Project','Contractor','Work Description','Contract Value (₹L)','Revised Value (₹L)','Paid to Date (₹L)','Completion Date','Status'].map(h=>(
                  <th key={h} className="table-th">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && <tr><td colSpan="9" className="table-td text-center text-gray-500">No contracts available.</td></tr>}
              {filtered.map(c=>{
                const pct = (c.paidToDate/c.revisedValue)*100;
                return (
                  <tr key={c.id} className="table-tr">
                    <td className="table-td font-mono text-xs text-blue-700 font-semibold whitespace-nowrap">{c.contractNo}</td>
                    <td className="table-td max-w-[140px] truncate">{c.projectName}</td>
                    <td className="table-td max-w-[140px] truncate">{c.contractorName}</td>
                    <td className="table-td max-w-[160px] truncate text-gray-600">{c.workDescription}</td>
                    <td className="table-td text-right font-mono">{c.contractValue.toLocaleString('en-IN')}</td>
                    <td className="table-td text-right font-mono">{c.revisedValue.toLocaleString('en-IN')}</td>
                    <td className="table-td text-right">
                      <div className="flex flex-col items-end gap-1">
                        <span className="font-mono font-semibold text-orange-600">{c.paidToDate.toLocaleString('en-IN')}</span>
                        <div className="w-16 bg-gray-100 rounded-full h-1.5">
                          <div className="h-1.5 rounded-full bg-orange-400" style={{width:`${Math.min(pct,100)}%`}}/>
                        </div>
                        <span className="text-xs text-gray-400">{pct.toFixed(1)}%</span>
                      </div>
                    </td>
                    <td className="table-td whitespace-nowrap text-gray-500">{c.completionDate}</td>
                    <td className="table-td"><span className={badge[c.status]}>{c.status}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
