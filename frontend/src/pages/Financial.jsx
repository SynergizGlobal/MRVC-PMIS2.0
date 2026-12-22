import React, { useState } from 'react';
import { mockTransactions, mockBudgetHeads } from '../data/mockData.js';
import { TrendingUp } from 'lucide-react';

export default function Financial() {
  const [tab, setTab]     = useState('ledger');
  const [search, setSearch] = useState('');

  const totalDebit  = mockTransactions.reduce((s,t)=>s+t.debit, 0);
  const totalCredit = mockTransactions.reduce((s,t)=>s+t.credit,0);
  const netPosition = totalCredit - totalDebit;

  const filteredTx = mockTransactions.filter(t =>
    t.description.toLowerCase().includes(search.toLowerCase()) ||
    t.voucherNo.toLowerCase().includes(search.toLowerCase()) ||
    (t.projectName||'').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 space-y-5">
      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          {l:'Total Payments', v:`₹${(totalDebit/10000000).toFixed(2)} Cr`,  bg:'bg-white', tc:'text-red-700', icon:TrendingUp},
          {l:'Total Receipts', v:`₹${(totalCredit/10000000).toFixed(2)} Cr`, bg:'bg-white', tc:'text-green-700', icon:TrendingUp},
          {l:'Net Position',   v:`₹${(netPosition/10000000).toFixed(2)} Cr`, bg:'bg-white', tc:'text-blue-700', icon:TrendingUp},
          {l:'Transactions',   v:mockTransactions.length,                     bg:'bg-white', tc:'text-purple-700', icon:TrendingUp},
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

      {/* Tabs */}
      <div className="flex gap-2 border-b border-gray-200">
        {[{k:'ledger',v:'Transaction Ledger'},{k:'budget',v:'Budget Heads'}].map(t=>(
          <button key={t.k} onClick={()=>setTab(t.k)}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${tab===t.k?'border-blue-600 text-blue-600':'border-transparent text-gray-500 hover:text-gray-700'}`}>
            {t.v}
          </button>
        ))}
      </div>

      {/* Ledger */}
      {tab==='ledger' && (
        <div className="card p-0 overflow-hidden">
          <div className="p-4 border-b border-gray-100">
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search transactions..." className="input max-w-xs"/>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  {['Date','Voucher No.','Description','Project','Type','Ledger','Debit (₹)','Credit (₹)','Approved By'].map(h=>(
                    <th key={h} className="table-th">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredTx.length === 0 && <tr><td colSpan="9" className="table-td text-center text-gray-500">No transactions available.</td></tr>}
                {filteredTx.map(tx=>(
                  <tr key={tx.id} className="table-tr">
                    <td className="table-td whitespace-nowrap text-gray-500">{tx.date}</td>
                    <td className="table-td font-mono text-xs text-blue-600 whitespace-nowrap">{tx.voucherNo}</td>
                    <td className="table-td max-w-[180px] truncate">{tx.description}</td>
                    <td className="table-td max-w-[120px] truncate text-xs text-gray-500">{tx.projectName||'—'}</td>
                    <td className="table-td whitespace-nowrap">
                      <span className={tx.type==='Payment'?'badge-red':tx.type==='Receipt'?'badge-green':'badge-blue'}>{tx.type}</span>
                    </td>
                    <td className="table-td max-w-[130px] truncate text-xs text-gray-600">{tx.ledger}</td>
                    <td className="table-td text-right font-mono text-red-600">{tx.debit>0?tx.debit.toLocaleString('en-IN'):'—'}</td>
                    <td className="table-td text-right font-mono text-green-600">{tx.credit>0?tx.credit.toLocaleString('en-IN'):'—'}</td>
                    <td className="table-td text-xs text-gray-500 whitespace-nowrap">{tx.approvedBy}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-gray-50 border-t border-gray-200">
                <tr>
                  <td colSpan={6} className="table-td font-semibold text-gray-700">Totals</td>
                  <td className="table-td text-right font-bold font-mono text-red-700">₹{totalDebit.toLocaleString('en-IN')}</td>
                  <td className="table-td text-right font-bold font-mono text-green-700">₹{totalCredit.toLocaleString('en-IN')}</td>
                  <td/>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}

      {/* Budget Heads */}
      {tab==='budget' && (
        <div className="card p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  {['Code','Head','Sub-Head','Sanctioned (₹L)','Revised (₹L)','Utilized (₹L)','Committed (₹L)','Balance (₹L)','% Used'].map(h=>(
                    <th key={h} className="table-th">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {mockBudgetHeads.length === 0 && <tr><td colSpan="9" className="table-td text-center text-gray-500">No budget heads available.</td></tr>}
                {mockBudgetHeads.map(bh=>(
                  <tr key={bh.id} className="table-tr">
                    <td className="table-td font-mono text-xs font-bold text-blue-700">{bh.code}</td>
                    <td className="table-td font-medium">{bh.head}</td>
                    <td className="table-td text-gray-600">{bh.subHead}</td>
                    <td className="table-td text-right font-mono">{bh.sanctionedAmount.toLocaleString('en-IN')}</td>
                    <td className="table-td text-right font-mono">{bh.revisedAmount.toLocaleString('en-IN')}</td>
                    <td className="table-td text-right font-mono text-orange-600 font-semibold">{bh.utilizedAmount.toLocaleString('en-IN')}</td>
                    <td className="table-td text-right font-mono text-blue-600">{bh.committedAmount.toLocaleString('en-IN')}</td>
                    <td className="table-td text-right font-mono text-green-700 font-semibold">{bh.balance.toLocaleString('en-IN')}</td>
                    <td className="table-td">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-100 rounded-full h-2 min-w-[60px]">
                          <div className={`h-2 rounded-full ${bh.percentage>=90?'bg-red-500':bh.percentage>=75?'bg-orange-400':'bg-green-500'}`}
                            style={{width:`${Math.min(bh.percentage,100)}%`}}/>
                        </div>
                        <span className={`text-xs font-bold ${bh.percentage>=90?'text-red-600':bh.percentage>=75?'text-orange-500':'text-green-600'}`}>
                          {bh.percentage.toFixed(1)}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
