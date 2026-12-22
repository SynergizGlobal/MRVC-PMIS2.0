import React, { useState } from 'react';
import {
  RotateCcw, ArrowLeft, LayoutGrid, FolderKanban, ReceiptIndianRupee,
  Landmark, Handshake, Users, UserCog, ChartColumnBig
} from 'lucide-react';
import Topbar from './components/layout/Topbar.jsx';
import Login from './pages/Login.jsx';
import Dashboard, { capabilityModules } from './pages/Dashboard.jsx';
import Projects from './pages/Projects.jsx';
import EBilling from './pages/EBilling.jsx';
import Financial from './pages/Financial.jsx';
import Contracts from './pages/Contracts.jsx';
import Vendors from './pages/Vendors.jsx';
import Reports from './pages/Reports.jsx';
import HR from './pages/HR.jsx';
import { ALL_MODULES, USERS } from './data/users.js';

const pages = {
  dashboard: { title: 'Dashboard', subtitle: 'Overview of projects, billing and finances', component: Dashboard },
  projects: { title: 'Projects', subtitle: 'Project portfolio and progress tracking', component: Projects },
  billing: { title: 'E-Billing', subtitle: 'Contractor bills and payment processing', component: EBilling },
  financial: { title: 'Financial', subtitle: 'Budget heads and financial transactions', component: Financial },
  contracts: { title: 'Contracts', subtitle: 'Contract management and details', component: Contracts },
  vendors: { title: 'Vendors', subtitle: 'Vendor registration and performance', component: Vendors },
  hr: { title: 'HR', subtitle: 'Employees, departments and leave details', component: HR },
  reports: { title: 'Reports', subtitle: 'MIS and analytics reports', component: Reports },
};

const railItems = [
  { key: 'dashboard', label: 'Dashboard', icon: LayoutGrid, color: '#2563eb' },
  { key: 'projects', label: 'Projects', icon: FolderKanban, color: '#0f766e' },
  { key: 'billing', label: 'Billing', icon: ReceiptIndianRupee, color: '#ea580c' },
  { key: 'financial', label: 'Finance', icon: Landmark, color: '#059669' },
  { key: 'contracts', label: 'Contracts', icon: Handshake, color: '#7c3aed' },
  { key: 'vendors', label: 'Vendors', icon: Users, color: '#db2777' },
  { key: 'hr', label: 'HR', icon: UserCog, color: '#0891b2' },
  { key: 'reports', label: 'Reports', icon: ChartColumnBig, color: '#ca8a04' },
];

function AccountModal({ mode, user, onClose, onSaveProfile }) {
  const [name, setName] = useState(user?.name || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const isProfile = mode === 'profile';

  const submit = (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    if (isProfile) {
      if (!name.trim()) {
        setError('Name is required.');
        return;
      }
      onSaveProfile(name.trim());
      setMessage('Profile updated successfully.');
      return;
    }
    const account = USERS.find((u) => u.username === user?.username || u.aliases?.includes(user?.username));
    if (!account || account.password !== currentPassword) {
      setError('Current password is incorrect.');
      return;
    }
    if (newPassword.length < 6) {
      setError('New password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('New passwords do not match.');
      return;
    }
    account.password = newPassword;
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setMessage('Password changed successfully.');
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-[100] p-4" onMouseDown={onClose}>
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6" onMouseDown={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-800">{isProfile ? 'Edit Profile' : 'Change Password'}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700 text-xl leading-none">&times;</button>
        </div>
        {error && <div className="mb-3 p-2.5 rounded-lg bg-red-50 text-red-700 text-sm">{error}</div>}
        {message && <div className="mb-3 p-2.5 rounded-lg bg-green-50 text-green-700 text-sm">{message}</div>}
        <form onSubmit={submit} className="space-y-4">
          {isProfile ? (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                <input value={user?.username || ''} disabled className="input bg-gray-100" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input value={name} onChange={(e) => setName(e.target.value)} className="input" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                <input value={user?.role || ''} disabled className="input bg-gray-100" />
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
                <input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} className="input" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="input" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
                <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="input" />
              </div>
            </>
          )}
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary">Close</button>
            <button type="submit" className="btn-primary">{isProfile ? 'Save Changes' : 'Change Password'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('pmis_user') || sessionStorage.getItem('pmis_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [active, setActive] = useState('dashboard');
  const [modal, setModal] = useState(null);
  const [dashboardView, setDashboardView] = useState('map');
  const [resetToken, setResetToken] = useState(0);

  const allowedModules = user?.modules || ALL_MODULES;

  const persistUser = (updated) => {
    const saved = JSON.stringify(updated);
    if (localStorage.getItem('pmis_user')) localStorage.setItem('pmis_user', saved);
    else sessionStorage.setItem('pmis_user', saved);
  };

  const handleLogin = (loggedInUser, remember) => {
    setUser(loggedInUser);
    const saved = JSON.stringify(loggedInUser);
    if (remember) {
      localStorage.setItem('pmis_user', saved);
      sessionStorage.removeItem('pmis_user');
    } else {
      sessionStorage.setItem('pmis_user', saved);
      localStorage.removeItem('pmis_user');
    }
    setActive('dashboard');
    setDashboardView('overview');
  };

  const handleChange = (key) => {
    if (pages[key]) setActive(key);
    setDashboardView(key === 'dashboard' ? 'overview' : 'map');
  };

  const handleBack = () => {
    setActive('dashboard');
    setDashboardView('overview');
    setResetToken((v) => v + 1);
  };

  const handleSaveProfile = (name) => {
    const updated = { ...user, name };
    setUser(updated);
    persistUser(updated);
  };

  const handleLogout = () => {
    setUser(null);
    setModal(null);
    localStorage.removeItem('pmis_user');
    sessionStorage.removeItem('pmis_user');
    setActive('dashboard');
    setDashboardView('overview');
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  const effectiveActive = pages[active] ? active : 'dashboard';
  const current = pages[effectiveActive] || pages.dashboard;
  const Page = current.component;
  const activeModule = capabilityModules.find((m) => m.key === effectiveActive);
  const ActiveIcon = activeModule?.icon;

  return (
    <div className="flex h-screen bg-[#eeeeee] overflow-hidden">
      <aside className="w-20 bg-white border-r border-gray-200 flex flex-col items-center py-4 gap-2 flex-shrink-0 shadow-sm z-10">
        <button onClick={() => handleBack()} title="Dashboard" className="p-1 rounded-lg hover:bg-gray-50 flex-shrink-0">
          <img src="/images/mrvclogo-transparent.png" alt="MRVC" className="h-12 w-12 object-contain" />
        </button>
        <div className="text-[10px] font-black text-[#084192] text-center leading-tight tracking-wide -mt-2 flex-shrink-0">
          MRVC<br />PMIS
        </div>
        <div className="flex-1 w-full overflow-y-auto min-h-0 flex flex-col items-center gap-0.5 py-1">
          {railItems.filter((item) => allowedModules.includes(item.key)).map(({ key, label, icon: Icon, color }) => {
            const isActive = effectiveActive === key;
            return (
              <button
                key={key}
                onClick={() => handleChange(key)}
                title={label}
                className={`flex flex-col items-center gap-0.5 w-full py-1.5 rounded-xl transition-all flex-shrink-0 ${
                  isActive ? 'bg-blue-50/80' : 'hover:bg-gray-50'
                }`}
              >
                <span
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-all"
                  style={{ background: isActive ? color : `${color}18`, color: isActive ? '#fff' : color, boxShadow: isActive ? `0 4px 10px ${color}30` : 'none' }}
                >
                  <Icon size={16} />
                </span>
                <span className={`text-[9px] font-semibold leading-tight ${isActive ? 'text-gray-800' : 'text-gray-500'}`}>{label}</span>
              </button>
            );
          })}
          <button
            onClick={() => handleBack()}
            title="Back to Dashboard"
            className="p-2 rounded-xl text-[#084192] hover:bg-blue-50 transition-colors flex-shrink-0 mt-1"
          >
            <ArrowLeft size={16} />
          </button>
        </div>
        <div className="pt-1 flex-shrink-0">
          <button
            onClick={handleBack}
            title="Reset"
            className="flex flex-col items-center gap-1 rounded-xl transition-opacity hover:opacity-85"
          >
            <span
              className="w-9 h-9 rounded-lg flex items-center justify-center shadow-sm"
              style={{ background: '#dc2626' }}
            >
              <RotateCcw size={18} color="#ffffff" strokeWidth={2.5} />
            </span>
            <span className="text-[10px] font-bold text-gray-600">Reset</span>
          </button>
        </div>
      </aside>
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar
          title={current.title}
          subtitle={current.subtitle}
          user={user}
          onEditProfile={() => setModal('profile')}
          onChangePassword={() => setModal('password')}
          onLogout={handleLogout}
        />
        <main className="flex-1 overflow-y-auto min-w-0">
          {effectiveActive !== 'dashboard' && activeModule && (
            <div className="bg-white border-b border-gray-200 px-6 py-4">
              <button
                onClick={handleBack}
                className="mb-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#084192] hover:text-blue-700"
              >
                <ArrowLeft size={15} /> Back to Dashboard
              </button>
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-sm" style={{ background: activeModule.color }}>
                  {ActiveIcon && <ActiveIcon size={20} />}
                </span>
                <div>
                  <h1 className="text-lg font-bold text-gray-800">{activeModule.label}</h1>
                  <p className="text-xs text-gray-500">{activeModule.desc}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {activeModule.capabilities.map((c) => (
                  <span key={c} className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-gray-100 text-gray-600">{c}</span>
                ))}
              </div>
            </div>
          )}
          <Page onNavigate={handleChange} onBack={handleBack} minimal view={dashboardView} resetToken={resetToken} />
        </main>
      </div>
      {modal && (
        <AccountModal
          mode={modal}
          user={user}
          onClose={() => setModal(null)}
          onSaveProfile={handleSaveProfile}
        />
      )}
    </div>
  );
}
