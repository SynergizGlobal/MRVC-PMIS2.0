import React from 'react';
import { BarChart3, Download, FileText, TrendingUp, PieChart } from 'lucide-react';
import { mockProjects, mockBudgetHeads, mockBills } from '../data/mockData.js';

const reports = [
  {title:'Project-wise Expenditure Report',   desc:'Detailed expenditure against budget for each project',      icon:<BarChart3 size={22} className="text-blue-600"/>,   category:'Financial', generated:'Not generated'},
  {title:'Monthly Bill Payment Status',       desc:'Status of all bills for the current month',                icon:<FileText size={22} className="text-green-600"/>,   category:'Billing',   generated:'Not generated'},
  {title:'Budget Utilization Report',         desc:'Head-wise budget utilization vs sanctioned amounts',       icon:<TrendingUp size={22} className="text-purple-600"/>, category:'Financial', generated:'Not generated'},
  {title:'Contractor Performance Report',     desc:'Rating and billing performance of all contractors',        icon:<PieChart size={22} className="text-orange-600"/>,  category:'Contracts', generated:'Not generated'},
  {title:'TDS & GST Summary',                 desc:'Monthly TDS deductions and GST payments summary',          icon:<FileText size={22} className="text-red-600"/>,     category:'Financial', generated:'Not generated'},
  {title:'Outstanding Bills Report',          desc:'All bills pending payment beyond due date',                icon:<BarChart3 size={22} className="text-yellow-600"/>, category:'Billing',   generated:'Not generated'},
];

export default function Reports() {
  const avgUtil = mockBudgetHeads.length
    ? (mockBudgetHeads.reduce((s,b)=>s+b.percentage,0)/mockBudgetHeads.length).toFixed(1)
    : (0).toFixed(1);

  return (
    <div className="p-6 space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          {l:'Total Projects',  v:mockProjects.length,    bg:'bg-white', tc:'text-blue-700', icon:BarChart3},
          {l:'Bills This Month',v:mockBills.length,       bg:'bg-white', tc:'text-green-700', icon:BarChart3},
          {l:'Budget Heads',    v:mockBudgetHeads.length, bg:'bg-white', tc:'text-purple-700', icon:BarChart3},
          {l:'Avg Utilization', v:`${avgUtil}%`,          bg:'bg-white', tc:'text-orange-700', icon:BarChart3},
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

      {/* Budget Bar Chart */}
      <div className="card">
        <h2 className="font-semibold text-gray-800 mb-5">Budget Head Utilization</h2>
        <div className="space-y-4">
          {mockBudgetHeads.length === 0 && <p className="text-sm text-gray-500">No budget heads available.</p>}
          {mockBudgetHeads.map(bh=>(
            <div key={bh.id} className="flex items-center gap-4">
              <div className="w-44 flex-shrink-0">
                <p className="text-xs font-semibold text-gray-700">{bh.head}</p>
                <p className="text-xs text-gray-400">{bh.subHead}</p>
              </div>
              <div className="flex-1 bg-gray-100 rounded-full h-5 relative overflow-hidden">
                <div
                  className={`h-5 rounded-full flex items-center justify-end pr-2 transition-all ${bh.percentage>=90?'bg-red-500':bh.percentage>=75?'bg-orange-400':'bg-blue-500'}`}
                  style={{width:`${Math.min(bh.percentage,100)}%`}}>
                  {bh.percentage>15 && <span className="text-white text-xs font-bold">{bh.percentage.toFixed(0)}%</span>}
                </div>
              </div>
              <div className="w-28 text-right flex-shrink-0">
                <p className="text-xs font-mono font-semibold text-gray-700">₹{bh.utilizedAmount.toLocaleString('en-IN')}L</p>
                <p className="text-xs text-gray-400">of ₹{bh.sanctionedAmount.toLocaleString('en-IN')}L</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Report Downloads */}
      <div className="card">
        <h2 className="font-semibold text-gray-800 mb-4">Available Reports</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reports.map((r,i)=>(
            <div key={i} className="flex items-start gap-4 p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="p-2 bg-gray-100 rounded-xl flex-shrink-0">{r.icon}</div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-800 text-sm">{r.title}</p>
                <p className="text-xs text-gray-500 mt-0.5">{r.desc}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="badge-blue">{r.category}</span>
                  <span className="text-xs text-gray-400">Generated: {r.generated}</span>
                </div>
              </div>
              <button className="btn-secondary flex items-center gap-1.5 text-xs flex-shrink-0">
                <Download size={13}/>PDF
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
