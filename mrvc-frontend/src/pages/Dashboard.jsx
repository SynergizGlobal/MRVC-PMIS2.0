import React, { useState, useEffect } from 'react';
import {
  TrendingUp, IndianRupee, FolderOpen, FileText, ArrowUpRight, ArrowDownRight,
  CalendarDays, Download, CheckCircle2, Clock3, AlertTriangle, ChevronRight,
  UserCog, Landmark, Activity, BellRing, UserRound, X, Search, ArrowRight,
  LayoutGrid, Handshake, Users, ChartColumnBig, Compass, Sparkles, ArrowLeft,
  Settings2, Code2, ShieldCheck, FolderKanban, ReceiptIndianRupee, Wallet, BriefcaseBusiness
} from 'lucide-react';
import { mockProjects, mockBills, mockTransactions, mockBudgetHeads } from '../data/mockData.js';

export const capabilityModules = [
  {
    key: 'dashboard', label: 'Dashboard', icon: LayoutGrid, color: '#2563eb', tint: '#dbeafe', size: 104,
    desc: 'A single view of project, billing and financial health across the organisation.',
    capabilities: ['Executive KPI summary', 'Project progress overview', 'Bill status analytics', 'Budget utilization trends', 'Recent transactions', 'Alerts & activity feed'],
  },
  {
    key: 'projects', label: 'Projects', icon: FolderKanban, color: '#0f766e', tint: '#ccfbf1', size: 104,
    desc: 'End-to-end management of the project lifecycle from sanction to closure.',
    capabilities: ['Project master register', 'Work order & milestone tracking', 'Physical progress updates', 'Contractor performance', 'Division-wise portfolio', 'Project closure checklist'],
  },
  {
    key: 'billing', label: 'E-Billing', icon: ReceiptIndianRupee, color: '#ea580c', tint: '#ffedd5', size: 88,
    desc: 'Digital contractor bill submission, verification and payment processing.',
    capabilities: ['Bill submission portal', 'RA bill verification', 'Multi-level approval workflow', 'Payment status tracking', 'Bill history & audit trail', 'Tax and deduction details'],
  },
  {
    key: 'financial', label: 'Financial', icon: Landmark, color: '#059669', tint: '#d1fae5', size: 88,
    desc: 'Budget heads, vouchers and complete financial control for every project.',
    capabilities: ['Budget head master', 'Sanction & utilization tracking', 'Voucher management', 'Receipts & payments', 'Ledger views', 'Financial year closing'],
  },
  {
    key: 'contracts', label: 'Contracts', icon: Handshake, color: '#7c3aed', tint: '#ede9fe', size: 88,
    desc: 'Contract agreements, commitments and compliance tracking in one place.',
    capabilities: ['Contract register', 'Agreement documents', 'Milestone commitments', 'Variation orders', 'Renewal & expiry alerts', 'Contractor compliance'],
  },
  {
    key: 'vendors', label: 'Vendors', icon: Users, color: '#db2777', tint: '#fce7f3', size: 88,
    desc: 'Vendor onboarding, document verification and performance management.',
    capabilities: ['Vendor registration', 'Document verification', 'Vendor rating & scoring', 'Order history', 'Blacklist management', 'Contact directory'],
  },
  {
    key: 'hr', label: 'HR', icon: UserCog, color: '#0891b2', tint: '#cffafe', size: 104,
    desc: 'Employee master, attendance, leave and role-based access information.',
    capabilities: ['Employee directory', 'Department master', 'Leave applications', 'Attendance register', 'Payroll inputs', 'Role & access mapping'],
  },
  {
    key: 'reports', label: 'Reports', icon: ChartColumnBig, color: '#ca8a04', tint: '#fef3c7', size: 104,
    desc: 'MIS reports and analytical views for informed decision making.',
    capabilities: ['Project MIS reports', 'Financial statements', 'Billing summaries', 'Export to Excel / PDF', 'Scheduled reports', 'Custom report builder'],
  },
];

const bubblePositions = {
  dashboard: { x: 40, y: 16 },
  projects: { x: 50, y: 9 },
  reports: { x: 60, y: 16 },
  billing: { x: 28, y: 44 },
  financial: { x: 72, y: 44 },
  contracts: { x: 28, y: 76 },
  vendors: { x: 72, y: 76 },
  hr: { x: 50, y: 88 },
};

const categories = [
  {
    id: 'baseline', number: '01', name: 'Baseline Activation', icon: CheckCircle2,
    color: '#159653', tint: '#dcfce7',
    desc: 'Rapid deployment of existing SynTrack PMIS modules and core setup.',
    modules: ['dashboard', 'projects', 'financial'],
    capabilities: ['Tenant provisioning & security setup', 'User directory & roles', 'Baseline module activation', 'Master data seeding', 'Standard dashboard setup'],
  },
  {
    id: 'workflows', number: '02', name: 'Config & Workflows', icon: Settings2,
    color: '#f47a16', tint: '#ffedd5',
    desc: 'Tailoring approval hierarchies, forms and integration connectors.',
    modules: ['billing', 'contracts', 'vendors'],
    capabilities: ['Approval matrices & sign-off flows', 'Custom form schemas', 'GIS & ERP connectors', 'Alert and escalation rules', 'Notification templates'],
  },
  {
    id: 'engineering', number: '03', name: 'Custom Engineering', icon: Code2,
    color: '#0879e8', tint: '#dbeafe',
    desc: 'Bespoke modules built for MSIDC-specific requirements.',
    modules: ['projects', 'reports', 'hr'],
    capabilities: ['MOM requirement tracking engine', 'Contractor submission portal', 'Executive analytics dashboards', 'Compliance workflows', 'Custom export generators'],
  },
  {
    id: 'validation', number: '04', name: 'Validation & Rollout', icon: ShieldCheck,
    color: '#7928cf', tint: '#f3e8ff',
    desc: 'UAT, security audits, training and production cutover.',
    modules: ['reports', 'financial', 'dashboard'],
    capabilities: ['End-to-end UAT sign-off', 'Security & penetration testing', 'Load performance benchmarking', 'Role-based user training', 'Go-live hypercare support'],
  },
];

const categoryPositions = {
  baseline: { x: 41, y: 27 },
  workflows: { x: 59, y: 27 },
  engineering: { x: 41, y: 73 },
  validation: { x: 59, y: 73 },
};

const flatIcons = {
  dashboard: (
    <>
      <rect x="3" y="3" width="8" height="8" rx="2" />
      <rect x="13" y="3" width="8" height="8" rx="2" />
      <rect x="3" y="13" width="8" height="8" rx="2" />
      <rect x="13" y="13" width="8" height="8" rx="2" />
    </>
  ),
  projects: (
    <path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6Z" />
  ),
  billing: (
    <>
      <path d="M6 2h9l4 4v16H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm8 2v3h3" />
      <rect x="8" y="11" width="8" height="1.8" rx="0.9" fill="#fff" />
      <rect x="8" y="15" width="6" height="1.8" rx="0.9" fill="#fff" />
    </>
  ),
  financial: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9 7h2.4l2.8 4 2.8-4H19l-4.2 5.6L19 18h-2.5l-2.8-4.1-2.9 4.1H8l4.3-5.6L9 7Z" fill="#fff" />
    </>
  ),
  contracts: (
    <>
      <path d="M6 2h9l4 4v16H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm8 2v3h3" />
      <path d="m8.5 13 2 2 4-4" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  vendors: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0H2.5Z" />
      <circle cx="17" cy="9" r="2.8" />
      <path d="M15 14.5a5 5 0 0 1 6.5 4.8H15v-4.8Z" />
    </>
  ),
  hr: (
    <>
      <circle cx="12" cy="6.5" r="3.5" />
      <path d="M5 21v-3.2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5V21H5Z" />
      <path d="m12 13-1.6 3 1.6 2 1.6-2-1.6-3Z" fill="#fff" />
    </>
  ),
  reports: (
    <>
      <rect x="3" y="12" width="4" height="9" rx="1" />
      <rect x="10" y="7" width="4" height="14" rx="1" />
      <rect x="17" y="3" width="4" height="18" rx="1" />
    </>
  ),
};

function FlatIcon({ name, color, size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      {flatIcons[name]}
    </svg>
  );
}

const statusColors = {
  Draft: '#cbd5e1',
  Submitted: '#60a5fa',
  'Under Verification': '#fbbf24',
  Approved: '#4ade80',
  Paid: '#16a34a',
  'On Hold': '#fb923c',
};

const trendValues = [];
const trendMonths = [];

function currentUser() {
  try {
    const saved = localStorage.getItem('pmis_user') || sessionStorage.getItem('pmis_user');
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

function TrendChart() {
  if (!trendValues.length) {
    return <p className="text-sm text-gray-500">No trend data available.</p>;
  }
  const max = Math.max(...trendValues, 1);
  const points = trendValues.map((v, i) => ({
    x: 20 + i * (560 / (trendValues.length - 1)),
    y: 132 - (v / max) * 96,
  }));
  const line = points.map((p, i) => `${i ? 'L' : 'M'} ${p.x} ${p.y}`).join(' ');
  const area = `${line} L ${points[points.length - 1].x} 140 L ${points[0].x} 140 Z`;

  return (
    <div className="mt-2">
      <svg viewBox="0 0 600 150" preserveAspectRatio="none" className="w-full h-32 overflow-visible">
        <defs>
          <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[35, 70, 105, 140].map((y) => (
          <line key={y} x1="20" y1={y} x2="580" y2={y} stroke="#eef2f7" strokeWidth="1" />
        ))}
        <path d={area} fill="url(#trendFill)" />
        <path d={line} fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {points.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r="3.5" fill="#ffffff" stroke="#2563eb" strokeWidth="2.5" />
        ))}
      </svg>
      <div className="flex justify-between px-2 text-[11px] text-gray-400 mt-1">
        {trendMonths.map((m) => <span key={m}>{m}</span>)}
      </div>
    </div>
  );
}

function BillDonut({ counts, total }) {
  let offset = 0;
  const gradient = Object.keys(statusColors)
    .filter((label) => counts[label] > 0)
    .map((label) => {
      const pct = (counts[label] / total) * 100;
      const segment = `${statusColors[label]} ${offset}% ${offset + pct}%`;
      offset += pct;
      return segment;
    })
    .join(', ');

  return (
    <div className="flex items-center gap-4">
      <div className="relative w-28 h-28 flex-shrink-0">
        <div
          className="w-full h-full rounded-full"
          style={{ background: gradient ? `conic-gradient(${gradient})` : '#e2e8f0' }}
        />
        <div className="absolute inset-[19%] bg-white rounded-full flex flex-col items-center justify-center shadow-inner">
          <span className="text-xl font-bold text-gray-800">{total}</span>
          <span className="text-[10px] text-gray-400 font-medium">Bills</span>
        </div>
      </div>
      <div className="flex-1 space-y-1">
        {Object.keys(statusColors).map((label) => (
          <div key={label} className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: statusColors[label] }} />
            <span className="text-[11px] text-gray-600 flex-1 truncate">{label}</span>
            <span className="text-[11px] font-bold text-gray-700">{counts[label] || 0}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CapabilityMap({ onNavigate, minimal = false, resetToken = 0 }) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [explored, setExplored] = useState(false);

  useEffect(() => {
    setExplored(false);
    setSelected(null);
    setSelectedCategory(null);
  }, [resetToken]);
  const filtered = capabilityModules.filter((m) =>
    `${m.label} ${m.desc} ${m.capabilities.join(' ')}`.toLowerCase().includes(query.trim().toLowerCase())
  );
  const totalCapabilities = capabilityModules.reduce((s, m) => s + m.capabilities.length, 0);
  const radiusX = explored ? 20 : 16;
  const radiusY = explored ? 42 : 38;

  return (
    <div className={`grid gap-6 ${selected || selectedCategory ? 'xl:grid-cols-[1fr_360px]' : 'grid-cols-1'}`}>
      <div className="card relative overflow-hidden">
        <div className="flex justify-end gap-3 mb-2">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search modules..."
              className="input pl-9 w-full sm:w-56"
            />
          </div>
        </div>

        <div className="relative h-[380px] md:h-[420px]">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
            {filtered.map((m) => {
              const pos = bubblePositions[m.key];
              return (
                <line key={m.key} x1="50" y1="50" x2={pos.x} y2={pos.y}
                  stroke={m.color} strokeWidth="0.4" strokeOpacity="0.5" strokeLinecap="round" />
              );
            })}
          </svg>

          <div className="orbit-ring absolute rounded-full pointer-events-none" style={{ width: '18%', height: '62%', left: '41%', top: '19%', zIndex: 0 }} />
          <div className="orbit-ring rev absolute rounded-full pointer-events-none" style={{ width: '28%', height: '84%', left: '36%', top: '8%', zIndex: 0 }} />

          {filtered.length === 0 && (
            <p className="absolute inset-0 flex items-center justify-center text-sm text-gray-400">No modules match your search.</p>
          )}

          {filtered.map((m) => {
            const pos = bubblePositions[m.key];
            const x = explored ? 50 + (pos.x - 50) * 1.12 : pos.x;
            const y = explored ? 50 + (pos.y - 50) * 1.12 : pos.y;
            const isSelected = selected?.key === m.key;
            const labelAbove = ['dashboard', 'projects', 'reports'].includes(m.key);
            const labelBlock = (
              <>
                <span className="text-[13px] font-bold leading-tight px-1 text-gray-700">{m.label}</span>
                <span className="text-[10px] text-gray-400">{m.capabilities.length} caps</span>
              </>
            );
            return (
              <button
                key={m.key}
                onClick={() => {
                  setSelected(m);
                  if (minimal) onNavigate?.(m.key);
                }}
                title={`${m.label} · ${m.capabilities.length} capabilities`}
                className={`bubble absolute z-20 p-0 transition-all duration-300 ${isSelected ? 'scale-105 z-30' : 'hover:z-30'}`}
                style={{
                  left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)',
                  width: m.size, height: m.size,
                }}
              >
                <span
                  className="sphere-face absolute inset-0 flex flex-col items-center justify-center gap-1.5 text-center"
                >
                  {labelBlock}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-gray-100 text-[11px] text-gray-500">
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#2563eb]" /> Project delivery</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#ea580c]" /> Billing</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#059669]" /> Finance</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#7c3aed]" /> Governance</span>
        </div>
      </div>

      {selected && (
        <div className="card relative h-fit xl:sticky xl:top-0">
          <button
            onClick={() => setSelected(null)}
            className="absolute right-4 top-4 text-gray-400 hover:text-gray-700"
            title="Close"
          >
            <X size={18} />
          </button>
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-md mb-4"
            style={{ background: selected.color }}
          >
            <selected.icon size={26} />
          </div>
          <span className="badge-blue">{selected.capabilities.length} capabilities</span>
          <h2 className="text-xl font-bold text-gray-800 mt-3">{selected.label}</h2>
          <p className="text-sm text-gray-500 mt-1 leading-relaxed">{selected.desc}</p>
          <div className="mt-5 border-t border-gray-100 pt-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-3">Individual capabilities</p>
            <ul className="space-y-2.5">
              {selected.capabilities.map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-sm text-gray-700">
                  <CheckCircle2 size={16} className="shrink-0 mt-0.5" style={{ color: selected.color }} />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
          {!minimal && (
            <button
              onClick={() => onNavigate?.(selected.key)}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 btn-primary"
            >
              Open {selected.label} <ArrowRight size={15} />
            </button>
          )}
        </div>
      )}

      {selectedCategory && (
        <div className="card relative h-fit xl:sticky xl:top-0">
          <button
            onClick={() => setSelectedCategory(null)}
            className="absolute right-4 top-4 text-gray-400 hover:text-gray-700"
            title="Close"
          >
            <X size={18} />
          </button>
          <span className="text-xs font-black" style={{ color: selectedCategory.color }}>{selectedCategory.number} · Delivery Stream</span>
          <h2 className="text-xl font-bold text-gray-800 mt-2">{selectedCategory.name}</h2>
          <p className="text-sm text-gray-500 mt-1 leading-relaxed">{selectedCategory.desc}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {selectedCategory.modules.map((key) => {
              const mod = capabilityModules.find((m) => m.key === key);
              return (
                <button
                  key={key}
                  onClick={() => { setExplored(false); setSelectedCategory(null); setSelected(mod); if (minimal) onNavigate?.(key); }}
                  className="text-[11px] font-bold px-2.5 py-1 rounded-full border border-gray-200 text-gray-600 hover:border-blue-300 hover:text-blue-700"
                >
                  {mod?.label || key}
                </button>
              );
            })}
          </div>
          <div className="mt-5 border-t border-gray-100 pt-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-3">Capabilities</p>
            <ul className="space-y-2.5">
              {selectedCategory.capabilities.map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-sm text-gray-700">
                  <CheckCircle2 size={16} className="shrink-0 mt-0.5" style={{ color: selectedCategory.color }} />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

function Overview() {
  const user = currentUser();
  const displayName = user?.name || 'User';
  const projects = mockProjects;
  const bills = mockBills;
  const transactions = mockTransactions;
  const budgetHeads = mockBudgetHeads;

  const totalBudget = projects.reduce((s, p) => s + p.budget, 0);
  const totalSpent = projects.reduce((s, p) => s + p.spent, 0);
  const activeProjects = projects.filter((p) => p.status === 'Active').length;
  const pendingBills = bills.filter((b) => ['Submitted', 'Under Verification', 'Draft'].includes(b.status)).length;
  const totalPayable = bills.filter((b) => b.status === 'Approved').reduce((s, b) => s + (b.payableAmount || 0), 0);
  const sanctioned = budgetHeads.reduce((s, b) => s + b.sanctionedAmount, 0);
  const utilized = budgetHeads.reduce((s, b) => s + b.utilizedAmount, 0);
  const budgetPct = totalBudget ? (totalSpent / totalBudget) * 100 : 0;
  const utilPct = sanctioned ? (utilized / sanctioned) * 100 : 0;

  const billCounts = {};
  bills.forEach((b) => { billCounts[b.status] = (billCounts[b.status] || 0) + 1; });

  const kpis = [
    { title: 'Active Projects', value: activeProjects, sub: `${projects.length} projects in portfolio`, icon: <FolderOpen size={20} />, tone: 'blue', trend: '+8.2%', up: true },
    { title: 'Total Budget', value: `₹${totalBudget.toFixed(0)} L`, sub: `Spent ₹${totalSpent.toFixed(0)} L · ${budgetPct.toFixed(1)}%`, icon: <IndianRupee size={20} />, tone: 'green', trend: '+2.4%', up: true },
    { title: 'Pending Bills', value: pendingBills, sub: `Payable ₹${(totalPayable / 100000).toFixed(2)} L`, icon: <FileText size={20} />, tone: 'orange', trend: '-3.1%', up: false },
    { title: 'Budget Utilization', value: `${utilPct.toFixed(1)}%`, sub: `₹${utilized.toFixed(0)} L / ₹${sanctioned.toFixed(0)} L`, icon: <TrendingUp size={20} />, tone: 'purple', trend: '+5.6%', up: true },
  ];

  const toneClasses = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-emerald-50 text-emerald-600',
    orange: 'bg-orange-50 text-orange-500',
    purple: 'bg-violet-50 text-violet-600',
  };

  const dateLabel = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <>
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#084192] via-[#0b56ae] to-[#1d7bd6] text-white shadow-lg p-4 md:p-5">
        <div className="absolute -right-16 -top-24 w-72 h-72 rounded-full bg-white/5" />
        <div className="absolute right-24 -bottom-28 w-56 h-56 rounded-full bg-white/5" />
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center flex-shrink-0">
              <span className="text-lg font-bold">{(displayName.split(' ').map((n) => n[0]).join('').slice(0, 2)).toUpperCase()}</span>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-blue-200 font-semibold">Control Dashboard</p>
              <h2 className="text-lg md:text-xl font-bold mt-0.5">Welcome back, {displayName}</h2>
              <p className="text-xs text-blue-100 mt-0.5">Here's the latest across your projects, billing and finances.</p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-2 bg-white/12 border border-white/20 rounded-lg px-3 py-1.5 text-xs font-medium">
              <CalendarDays size={14} /> {dateLabel}
            </span>
            <button className="inline-flex items-center gap-2 bg-white text-[#084192] rounded-lg px-3 py-1.5 text-xs font-bold hover:bg-blue-50 transition-colors">
              <Download size={14} /> Export Report
            </button>
          </div>
        </div>
      </div>

      <div className="py-2">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {kpis.map((k, i) => (
            <div key={i} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${toneClasses[k.tone]}`}>{k.icon}</div>
                <span className={`inline-flex items-center gap-0.5 text-[11px] font-bold px-2 py-0.5 rounded-full ${k.up ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-500'}`}>
                  {k.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}{k.trend}
                </span>
              </div>
              <p className="text-xl font-bold text-gray-800 mt-3">{k.value}</p>
              <p className="text-[13px] font-semibold text-gray-700 mt-0.5">{k.title}</p>
              <p className="text-[11px] text-gray-400 mt-0.5">{k.sub}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mt-2">
        <div className="xl:col-span-2 space-y-5">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between gap-3">
              <div>
                <h2 className="font-bold text-gray-800">Project Progress Overview</h2>
                <p className="text-xs text-gray-500 mt-0.5">Physical and financial progress of ongoing works</p>
              </div>
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-[#084192] border border-blue-100">Current FY</span>
            </div>
            <div className="p-4 space-y-3.5">
              {projects.length === 0 && <p className="text-sm text-gray-500">No projects available.</p>}
              {projects.map((p) => (
                <div key={p.id} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="font-semibold text-gray-700 truncate">{p.name}</span>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <span className="text-xs text-gray-400">₹{p.spent}L / ₹{p.budget}L</span>
                      <span className={`text-xs font-bold ${p.status === 'On Hold' ? 'text-orange-500' : p.progress >= 80 ? 'text-emerald-600' : 'text-blue-600'}`}>{p.progress}%</span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-2 rounded-full ${p.status === 'On Hold' ? 'bg-orange-400' : p.progress >= 80 ? 'bg-emerald-500' : 'bg-blue-500'}`}
                      style={{ width: `${p.progress}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-gray-400">{p.contractor} · {p.division}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between gap-3">
              <div>
                <h2 className="font-bold text-gray-800">Budget &amp; Expenditure Trend</h2>
                <p className="text-xs text-gray-500 mt-0.5">Monthly utilization across the financial year</p>
              </div>
              <div className="flex items-center gap-4 text-[11px] text-gray-500">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#084192]" /> Utilization</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-blue-400" /> Trend</span>
              </div>
            </div>
            <div className="p-4">
              <TrendChart />
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between gap-3">
              <h2 className="font-bold text-gray-800">Bill Status</h2>
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-[#084192] border border-blue-100">{bills.length} total</span>
            </div>
            <div className="p-4">
              <BillDonut counts={billCounts} total={bills.length || 1} />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-100">
              <h2 className="font-bold text-gray-800">Quick Actions</h2>
            </div>
            <div className="p-4 pt-3 space-y-1.5">
              {[
                { label: 'View My Profile', icon: <UserRound size={15} /> },
                { label: 'Assigned Tasks', icon: <CheckCircle2 size={15} /> },
                { label: 'Pending Approvals', icon: <Clock3 size={15} /> },
                { label: 'HR & Attendance', icon: <BriefcaseBusiness size={15} /> },
              ].map((a) => (
                <button key={a.label} className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg border border-gray-100 hover:border-blue-200 hover:bg-blue-50/50 text-left transition-colors">
                  <span className="w-7 h-7 rounded-md bg-blue-50 text-blue-600 flex items-center justify-center">{a.icon}</span>
                  <span className="flex-1 text-xs font-semibold text-gray-700">{a.label}</span>
                  <ChevronRight size={14} className="text-gray-300" />
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between gap-3">
              <h2 className="font-bold text-gray-800">Alerts &amp; Activity</h2>
              <BellRing size={15} className="text-gray-400" />
            </div>
            <div className="p-4 pt-3 space-y-3">
              <p className="text-sm text-gray-500">No alerts or recent activity.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 mt-4 overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between gap-3">
          <div>
            <h2 className="font-bold text-gray-800">Recent Financial Transactions</h2>
            <p className="text-xs text-gray-500 mt-0.5">Latest entries across all budget heads</p>
          </div>
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-[#084192] border border-blue-100">Last 5</span>
        </div>
        <div className="overflow-x-auto p-4 pt-3">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                {['Date', 'Voucher No.', 'Description', 'Type', 'Debit (₹)', 'Credit (₹)'].map((h) => (
                  <th key={h} className="table-th">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {transactions.length === 0 && (
                <tr><td colSpan="6" className="table-td text-center text-gray-500">No transactions available.</td></tr>
              )}
              {transactions.slice(0, 5).map((tx) => (
                <tr key={tx.id} className="table-tr">
                  <td className="table-td text-gray-500 whitespace-nowrap">{tx.date}</td>
                  <td className="table-td font-mono text-xs text-blue-600">{tx.voucherNo}</td>
                  <td className="table-td max-w-xs truncate">{tx.description}</td>
                  <td className="table-td">
                    <span className={tx.type === 'Payment' ? 'badge-red' : tx.type === 'Receipt' ? 'badge-green' : 'badge-blue'}>{tx.type}</span>
                  </td>
                  <td className="table-td text-right font-mono text-red-600">{tx.debit > 0 ? tx.debit.toLocaleString('en-IN') : '—'}</td>
                  <td className="table-td text-right font-mono text-green-600">{tx.credit > 0 ? tx.credit.toLocaleString('en-IN') : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default function Dashboard({ minimal = false }) {
  return (
    <div className={minimal ? 'p-4 min-h-full bg-[#eeeeee]' : 'p-4 md:p-5 space-y-10 min-h-full bg-[#eeeeee]'}>
      {!minimal && (
        <div>
          <h1 className="text-xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-xs text-gray-500 mt-0.5">Overview of projects, billing and finances</p>
        </div>
      )}
      <Overview />
    </div>
  );
}
