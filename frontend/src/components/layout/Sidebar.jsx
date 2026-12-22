import React from 'react';
import {
  LayoutDashboard, FolderOpen, FileText, TrendingUp,
  FileSignature, Users, BarChart3,
  BriefcaseBusiness, Menu, LogOut
} from 'lucide-react';

const navItems = [
  { key: 'dashboard',   label: 'Dashboard',    icon: <LayoutDashboard size={18} /> },
  { key: 'projects',    label: 'Projects',      icon: <FolderOpen size={18} /> },
  { key: 'billing',     label: 'E-Billing',     icon: <FileText size={18} /> },
  { key: 'financial',   label: 'Financial',     icon: <TrendingUp size={18} /> },
  { key: 'contracts',   label: 'Contracts',     icon: <FileSignature size={18} /> },
  { key: 'vendors',     label: 'Vendors',       icon: <Users size={18} /> },
  { key: 'hr',          label: 'HR',            icon: <BriefcaseBusiness size={18} /> },
  { key: 'reports',     label: 'Reports',       icon: <BarChart3 size={18} /> },
];

export default function Sidebar({ active, onChange, allowedModules, collapsed, onToggle, user, onLogout }) {
  const visibleItems = navItems.filter((item) => allowedModules.includes(item.key));

  return (
    <aside className={`h-screen bg-[#084192] border-r border-[#063a7d] flex flex-col transition-all duration-300 shadow-sm z-20 ${collapsed ? 'w-16' : 'w-64'}`}>
      {/* Logo */}
      <div className={`flex flex-col items-center bg-white border-b border-gray-200 min-h-[64px] ${
        collapsed ? 'gap-1 px-1 py-2' : 'gap-1.5 px-4 py-2'
      }`}>
        <div className="text-center">
          <p className={`font-bold text-[#084192] leading-tight ${collapsed ? 'text-[9px]' : 'text-xs'}`}>MRVC</p>
          <p className={`text-gray-500 leading-tight ${collapsed ? 'text-[9px]' : 'text-xs'}`}>PMIS</p>
        </div>
        <div className={`flex items-center ${collapsed ? 'flex-col gap-1' : 'w-full gap-2'}`}>
          <img
            src="/images/mrvclogo-transparent.png"
            alt="MRVC"
            className={`object-contain flex-shrink-0 ${collapsed ? 'h-7 w-7' : 'h-9 w-9'}`}
          />
          <button
            onClick={onToggle}
            className={`sidebar-toggle p-1 rounded-lg hover:bg-gray-100 text-gray-500 flex-shrink-0 ${collapsed ? '' : 'ml-auto'}`}
            title="Toggle sidebar"
          >
            <Menu size={18} />
          </button>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {visibleItems.map(item => (
          <div key={item.key}
            onClick={() => onChange(item.key)}
            className={`sidebar-link ${active === item.key ? 'active' : ''}`}>
            <span className="flex-shrink-0">{item.icon}</span>
            {!collapsed && (
              <>
                <span className="flex-1">{item.label}</span>
                {item.badge && (
                  <span className={`text-xs px-1.5 py-0.5 rounded-full font-semibold ${active === item.key ? 'bg-white text-[#084192]' : 'bg-white/15 text-white'}`}>
                    {item.badge}
                  </span>
                )}
              </>
            )}
          </div>
        ))}
      </nav>

      {/* User */}
      {!collapsed && (
        <div className="p-4 border-t border-white/20">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white/15 rounded-full flex items-center justify-center">
              <span className="text-xs font-bold text-white">
                {(user?.name || 'User').split(' ').map(n => n[0]).join('').slice(0, 2)}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-white truncate">{user?.name || 'User'}</p>
              <p className="text-xs text-white/70 truncate">{user?.role || ''}</p>
            </div>
            {onLogout && (
              <button onClick={onLogout} className="text-white/70 hover:text-red-300" title="Logout">
                <LogOut size={14} />
              </button>
            )}
          </div>
        </div>
      )}
    </aside>
  );
}
