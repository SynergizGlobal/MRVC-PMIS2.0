import React, { useState } from 'react';
import { mockVendors } from '../data/mockData.js';
import { Search, Plus, Star, Users } from 'lucide-react';

const badge = {
  Active:'badge-green', Blacklisted:'badge-red', Inactive:'badge-gray', 'Under Review':'badge-yellow'
};

export default function Vendors() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const statuses = ['All','Active','Under Review','Inactive','Blacklisted'];

  const filtered = mockVendors.filter(v=>
    (filter==='All' || v.status===filter) &&
    (v.name.toLowerCase().includes(search.toLowerCase()) ||
     v.vendorCode.toLowerCase().includes(search.toLowerCase()) ||
     v.category.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="p-6 space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          {l:'Total Vendors',   v:mockVendors.length, bg:'bg-white', tc:'text-gray-800', icon:Users},
          {l:'Active',          v:mockVendors.filter(v=>v.status==='Active').length, bg:'bg-white', tc:'text-green-700', icon:Users},
          {l:'Under Review',    v:mockVendors.filter(v=>v.status==='Under Review').length, bg:'bg-white', tc:'text-yellow-700', icon:Users},
          {l:'Total Billed (₹L)', v:mockVendors.reduce((s,v)=>s+v.totalBilled,0).toLocaleString('en-IN'), bg:'bg-white', tc:'text-blue-700', icon:Users},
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
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search vendors..." className="input pl-8 w-56"/>
          </div>
          <button className="btn-primary flex items-center gap-2"><Plus size={15}/>Add Vendor</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.length === 0 && <div className="card col-span-full text-center text-gray-500 py-8">No vendors available.</div>}
        {filtered.map(v=>(
          <div key={v.id} className="card hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="flex items-center gap-1.5 text-xs font-mono text-blue-600 font-semibold"><Users size={14}/>{v.vendorCode}</p>
                <h3 className="font-semibold text-gray-800 leading-snug">{v.name}</h3>
                <p className="text-xs text-gray-500 mt-0.5">{v.category}</p>
              </div>
              <span className={badge[v.status]}>{v.status}</span>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-3 text-xs">
              <div className="bg-gray-50 rounded-lg p-2"><p className="text-gray-400">GST No.</p><p className="font-mono font-medium text-gray-700">{v.gstNo}</p></div>
              <div className="bg-gray-50 rounded-lg p-2"><p className="text-gray-400">PAN No.</p><p className="font-mono font-medium text-gray-700">{v.panNo}</p></div>
              <div className="bg-gray-50 rounded-lg p-2"><p className="text-gray-400">City / State</p><p className="font-medium text-gray-700">{v.city}, {v.state}</p></div>
              <div className="bg-gray-50 rounded-lg p-2"><p className="text-gray-400">Total Billed</p><p className="font-bold text-blue-700">₹{v.totalBilled.toLocaleString('en-IN')} L</p></div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-xs">
              <div><p className="text-gray-400">Contact</p><p className="font-medium text-gray-700">{v.contactPerson}</p></div>
              <div className="text-right"><p className="text-gray-400">Contracts</p><p className="font-bold text-gray-700">{v.totalContracts}</p></div>
              <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg">
                <Star size={12} className="text-yellow-500 fill-yellow-400"/>
                <span className="font-bold text-yellow-700">{v.rating}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
