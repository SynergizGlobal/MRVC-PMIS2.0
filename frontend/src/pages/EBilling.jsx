import React, { useState } from 'react';
import { Plus, Search, Eye, Download, CheckCircle2, Clock, XCircle, AlertCircle, FileText } from 'lucide-react';
import { mockBills } from '../data/mockData.js';

const statusBadge = {
  Draft:'badge-gray', Submitted:'badge-blue', 'Under Verification':'badge-yellow',
  Approved:'badge-green', Paid:'badge-green', Rejected:'badge-red', 'On Hold':'badge-yellow'
};

function StatusIcon({ s }) {
  if (s==='Paid'||s==='Approved') return <CheckCircle2 size={14} className="text-green-500"/>;
  if (s==='Rejected')             return <XCircle size={14} className="text-red-500"/>;
  if (s==='On Hold')              return <AlertCircle size={14} className="text-orange-500"/>;
  return <Clock size={14} className="text-blue-500"/>;
}

export default function EBilling() {
  const [search, setSearch]   = useState('');
  const [filter, setFilter]   = useState('All');
  const [selected, setSelected] = useState(null);

  const statuses = ['All','Draft','Submitted','Under Verification','Approved','Paid','On Hold','Rejected'];

  const filtered = mockBills.filter(b =>
    (filter==='All' || b.status===filter) &&
    (b.billNo.toLowerCase().includes(search.toLowerCase()) ||
     b.projectName.toLowerCase().includes(search.toLowerCase()) ||
     b.contractorName.toLowerCase().includes(search.toLowerCase()))
  );

  const totalGross   = filtered.reduce((s,b)=>s+b.grossAmount,  0);
  const totalPayable = filtered.reduce((s,b)=>s+b.payableAmount,0);

  return (
    <div className="p-6 space-y-5">

      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          {l:'Total Bills',      v:mockBills.length,                                                                      bg:'bg-white', tc:'text-gray-800', icon:FileText},
          {l:'Pending Action',   v:mockBills.filter(b=>['Submitted','Under Verification'].includes(b.status)).length,    bg:'bg-white', tc:'text-orange-600', icon:FileText},
          {l:'Approved',         v:mockBills.filter(b=>b.status==='Approved').length,                                    bg:'bg-white', tc:'text-green-700', icon:FileText},
          {l:'Paid',             v:mockBills.filter(b=>b.status==='Paid').length,                                        bg:'bg-white', tc:'text-blue-700', icon:FileText},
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

      {/* Filters */}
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
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search bills..." className="input pl-8 w-56"/>
          </div>
          <button className="btn-primary flex items-center gap-2"><Plus size={15}/>New Bill</button>
        </div>
      </div>

      {/* Table */}
      <div className="card p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                {['Bill No.','Project','Contractor','Bill Type','RA No.','Date','Gross Amt (₹)','Payable (₹)','Status','Actions'].map(h=>(
                  <th key={h} className="table-th">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && <tr><td colSpan="10" className="table-td text-center text-gray-500">No bills available.</td></tr>}
              {filtered.map(b=>(
                <tr key={b.id} className="table-tr">
                  <td className="table-td font-mono text-xs text-blue-700 font-semibold whitespace-nowrap">{b.billNo}</td>
                  <td className="table-td max-w-[150px] truncate">{b.projectName}</td>
                  <td className="table-td max-w-[130px] truncate">{b.contractorName}</td>
                  <td className="table-td whitespace-nowrap"><span className="badge-blue">{b.billType}</span></td>
                  <td className="table-td text-center">{b.raNo>0?`#${b.raNo}`:'—'}</td>
                  <td className="table-td whitespace-nowrap text-gray-500">{b.billDate}</td>
                  <td className="table-td text-right font-mono">{b.grossAmount.toLocaleString('en-IN')}</td>
                  <td className="table-td text-right font-mono text-green-700 font-semibold">{b.payableAmount.toLocaleString('en-IN')}</td>
                  <td className="table-td">
                    <div className="flex items-center gap-1.5">
                      <StatusIcon s={b.status}/>
                      <span className={statusBadge[b.status]}>{b.status}</span>
                    </div>
                  </td>
                  <td className="table-td">
                    <div className="flex items-center gap-2">
                      <button onClick={()=>setSelected(b)} className="text-blue-500 hover:text-blue-700"><Eye size={15}/></button>
                      <button className="text-gray-400 hover:text-gray-600"><Download size={15}/></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-gray-50 border-t border-gray-200">
              <tr>
                <td colSpan={6} className="table-td font-semibold text-gray-700">Total ({filtered.length} bills)</td>
                <td className="table-td text-right font-bold text-gray-800">₹{totalGross.toLocaleString('en-IN')}</td>
                <td className="table-td text-right font-bold text-green-700">₹{totalPayable.toLocaleString('en-IN')}</td>
                <td colSpan={2}/>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={()=>setSelected(null)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={e=>e.stopPropagation()}>
            {/* Header */}
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-gray-500 font-mono">{selected.billNo}</p>
                  <h2 className="text-xl font-bold text-gray-800 mt-0.5">{selected.projectName}</h2>
                  <p className="text-sm text-gray-500">{selected.contractorName}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={statusBadge[selected.status]}>{selected.status}</span>
                  <button onClick={()=>setSelected(null)} className="text-gray-400 hover:text-gray-600 text-2xl">&times;</button>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-5">
              {/* Bill Info */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  {l:'Bill Type', v:selected.billType},{l:'RA Number', v:selected.raNo>0?`#${selected.raNo}`:'N/A'},
                  {l:'Bill Date', v:selected.billDate},{l:'Due Date', v:selected.dueDate},
                  {l:'MB Reference', v:selected.measurementBookRef},{l:'Submitted On', v:selected.submittedDate},
                ].map(f=>(
                  <div key={f.l} className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-500">{f.l}</p>
                    <p className="text-sm font-semibold text-gray-800 mt-0.5">{f.v}</p>
                  </div>
                ))}
              </div>

              {/* Financial Breakdown */}
              <div>
                <h3 className="font-semibold text-gray-700 mb-3">Financial Breakdown</h3>
                <div className="bg-gray-50 rounded-xl divide-y divide-gray-200">
                  {[
                    {l:'Gross Amount',        v:selected.grossAmount,  cls:'font-semibold'},
                    {l:'Less: Deductions',     v:-selected.deductions,  cls:'text-red-600'},
                    {l:'Net Amount',           v:selected.netAmount,    cls:'font-bold text-gray-800'},
                    {l:'Add: GST (18%)',        v:selected.gst,          cls:'text-gray-600'},
                    {l:'Less: TDS (5%)',        v:-selected.tds,         cls:'text-red-600'},
                    {l:'Less: Retention (5%)', v:-selected.retention,   cls:'text-red-600'},
                  ].map(r=>(
                    <div key={r.l} className="flex justify-between px-4 py-2.5">
                      <span className="text-sm text-gray-600">{r.l}</span>
                      <span className={`text-sm font-mono ${r.cls}`}>₹{Math.abs(r.v).toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                  <div className="flex justify-between px-4 py-3 bg-green-50 rounded-b-xl">
                    <span className="text-sm font-bold text-green-800">NET PAYABLE AMOUNT</span>
                    <span className="text-sm font-bold font-mono text-green-800">₹{selected.payableAmount.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

              {selected.remarks && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                  <p className="text-xs font-semibold text-yellow-700">Remarks</p>
                  <p className="text-sm text-yellow-800 mt-1">{selected.remarks}</p>
                </div>
              )}

              <div className="flex gap-3 pt-2 flex-wrap">
                {selected.status==='Submitted'         && <button className="btn-primary">Verify Bill</button>}
                {selected.status==='Under Verification' && <button className="btn-success">Approve Bill</button>}
                {selected.status==='Approved'           && <button className="btn-success">Release Payment</button>}
                <button className="btn-secondary flex items-center gap-2"><Download size={14}/>Download PDF</button>
                <button onClick={()=>setSelected(null)} className="btn-secondary ml-auto">Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
