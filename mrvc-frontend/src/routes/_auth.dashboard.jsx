import Dashboard from '../pages/Dashboard.jsx';

export const handle = {
  sidebarKey: 'dashboard',
  topbar: {
    title: 'Dashboard',
    subtitle: 'Overview of projects, billing and finances',
  },
};

export default function DashboardRoute() {
  return <Dashboard minimal />;
}