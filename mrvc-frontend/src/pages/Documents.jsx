import React, { useState } from 'react';
import {
  FileText, FolderOpen, Upload, Search, Download, Eye, CheckCircle2,
  Clock3, Archive, FileSignature, FileSpreadsheet, Image as ImageIcon, X
} from 'lucide-react';

const sampleDocuments = [
  { id: 1, name: 'Detailed Project Report - Western Corridor.pdf', category: 'Project Reports', project: 'Western Line Corridor Upgrade', version: 'v3.2', size: '4.8 MB', uploadedBy: 'A. Mehta', date: '18 Nov 2026', status: 'Approved', icon: FileText },
  { id: 2, name: 'Agreement - L&T Package C1.pdf', category: 'Contracts', project: 'Western Line Corridor Upgrade', version: 'v1.0', size: '2.1 MB', uploadedBy: 'S. Patil', date: '15 Nov 2026', status: 'Approved', icon: FileSignature },
  { id: 3, name: 'RA Bill #12 - November 2026.xlsx', category: 'Billing', project: 'Central Substation Modernization', version: 'v2.1', size: '860 KB', uploadedBy: 'R. Shah', date: '14 Nov 2026', status: 'Pending Review', icon: FileSpreadsheet },
  { id: 4, name: 'Site Photographs - Station Phase II.zip', category: 'Site Evidence', project: 'Station Redevelopment - Phase II', version: 'v1.4', size: '18.6 MB', uploadedBy: 'K. Rao', date: '11 Nov 2026', status: 'Approved', icon: ImageIcon },
  { id: 5, name: 'Safety Compliance Certificate.pdf', category: 'Compliance', project: 'Signalling & Telecom Upgradation', version: 'v1.0', size: '1.2 MB', uploadedBy: 'P. Desai', date: '09 Nov 2026', status: 'Pending Review', icon: FileText },
  { id: 6, name: 'Budget Sanction Order 2026-27.pdf', category: 'Finance', project: 'Organisation Wide', version: 'v1.0', size: '640 KB', uploadedBy: 'Finance Team', date: '04 Nov 2026', status: 'Approved', icon: FileText },
  { id: 7, name: 'Vendor Registration - Siemens Ltd.pdf', category: 'Vendors', project: 'Central Substation Modernization', version: 'v2.0', size: '3.4 MB', uploadedBy: 'V. Nair', date: '28 Oct 2026', status: 'Archived', icon: FolderOpen },
];

const statusClass = {
  Approved: 'badge-green',
  'Pending Review': 'badge-yellow',
  Rejected: 'badge-red',
  Archived: 'badge-gray',
};

export default function Documents() {
  const [documents, setDocuments] = useState(sampleDocuments);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');
  const [showUpload, setShowUpload] = useState(false);
  const [form, setForm] = useState({ name: '', category: 'Project Reports', project: '' });

  const categories = ['All', ...new Set(sampleDocuments.map((d) => d.category))];
  const statuses = ['All', 'Approved', 'Pending Review', 'Rejected', 'Archived'];

  const filtered = documents.filter((d) => {
    const matchQuery = `${d.name} ${d.project} ${d.uploadedBy}`.toLowerCase().includes(query.trim().toLowerCase());
    return matchQuery && (category === 'All' || d.category === category) && (status === 'All' || d.status === status);
  });

  const stats = [
    { label: 'Total Documents', value: documents.length, icon: FolderOpen, color: 'text-blue-700' },
    { label: 'Approved', value: documents.filter((d) => d.status === 'Approved').length, icon: CheckCircle2, color: 'text-green-700' },
    { label: 'Pending Review', value: documents.filter((d) => d.status === 'Pending Review').length, icon: Clock3, color: 'text-yellow-700' },
    { label: 'Archived', value: documents.filter((d) => d.status === 'Archived').length, icon: Archive, color: 'text-gray-600' },
  ];

  const upload = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    setDocuments((prev) => [
      {
        id: prev.length + 1,
        name: form.name.trim(),
        category: form.category,
        project: form.project.trim() || 'Organisation Wide',
        version: 'v1.0',
        size: '—',
        uploadedBy: 'You',
        date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        status: 'Pending Review',
        icon: FileText,
      },
      ...prev,
    ]);
    setForm({ name: '', category: 'Project Reports', project: '' });
    setShowUpload(false);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="stat-card">
            <div className="flex items-center justify-between">
              <p className="text-xs text-gray-500">{s.label}</p>
              <s.icon size={18} className={s.color} />
            </div>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="font-semibold text-gray-800">Document Register</h2>
            <p className="text-xs text-gray-500 mt-0.5">Project reports, agreements, bills and compliance records</p>
          </div>
          <button onClick={() => setShowUpload(true)} className="btn-primary flex items-center gap-2 self-start sm:self-auto">
            <Upload size={15} /> Upload Document
          </button>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search documents..." className="input pl-9" />
          </div>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="input sm:w-52">
            {categories.map((c) => <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>)}
          </select>
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="input sm:w-44">
            {statuses.map((s) => <option key={s} value={s}>{s === 'All' ? 'All Statuses' : s}</option>)}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="table-th">Document</th>
                <th className="table-th">Category</th>
                <th className="table-th">Project</th>
                <th className="table-th">Version</th>
                <th className="table-th">Uploaded By</th>
                <th className="table-th">Date</th>
                <th className="table-th">Status</th>
                <th className="table-th">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((d) => (
                <tr key={d.id} className="table-tr">
                  <td className="table-td">
                    <div className="flex items-center gap-3 min-w-[240px]">
                      <span className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                        <d.icon size={18} className="text-blue-600" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-medium text-gray-800 truncate">{d.name}</p>
                        <p className="text-xs text-gray-400">{d.size}</p>
                      </div>
                    </div>
                  </td>
                  <td className="table-td"><span className="badge-blue">{d.category}</span></td>
                  <td className="table-td text-xs">{d.project}</td>
                  <td className="table-td text-xs font-mono">{d.version}</td>
                  <td className="table-td text-xs">{d.uploadedBy}</td>
                  <td className="table-td text-xs">{d.date}</td>
                  <td className="table-td"><span className={statusClass[d.status] || 'badge-gray'}>{d.status}</span></td>
                  <td className="table-td">
                    <div className="flex items-center gap-1">
                      <button title="View" className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600 hover:bg-blue-50"><Eye size={15} /></button>
                      <button title="Download" className="p-1.5 rounded-lg text-gray-400 hover:text-green-600 hover:bg-green-50"><Download size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan="8" className="table-td text-center text-gray-400 py-8">No documents found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showUpload && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[100] p-4" onMouseDown={() => setShowUpload(false)}>
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6" onMouseDown={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-gray-800">Upload Project Document</h2>
              <button onClick={() => setShowUpload(false)} className="text-gray-400 hover:text-gray-700 text-xl leading-none"><X size={18} /></button>
            </div>
            <form onSubmit={upload} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Document Name</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" placeholder="e.g. Site Inspection Report.pdf" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="input">
                  {categories.filter((c) => c !== 'All').map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Project</label>
                <input value={form.project} onChange={(e) => setForm({ ...form, project: e.target.value })} className="input" placeholder="Optional" />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowUpload(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="btn-primary">Upload Document</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
