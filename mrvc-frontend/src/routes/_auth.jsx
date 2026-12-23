import { useState } from 'react';
import { Outlet, useMatches, redirect, useNavigate, Link } from 'react-router';
import Sidebar from '../components/layout/Sidebar.jsx';
import Topbar from '../components/layout/Topbar.jsx';
import { ArrowLeft } from "lucide-react";

export function clientLoader() {
  let user = null;

  try {
    const saved =
      localStorage.getItem('pmis_user') ??
      sessionStorage.getItem('pmis_user');

    user = saved ? JSON.parse(saved) : null;
  } catch {
    user = null;
  }

  if (!user?.username) {
    throw redirect('/');
  }

  return { user };
}

export default function SignedInLayout({ loaderData }) {
  const { user } = loaderData;
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const pageHandle = useMatches()
    .findLast((match) => match.handle?.topbar)
    ?.handle;

  const topbar = pageHandle?.topbar;
  const moduleIntro = pageHandle?.moduleIntro;
  const ModuleIcon = moduleIntro?.icon;

  function handleLogout() {
    localStorage.removeItem('pmis_user');
    sessionStorage.removeItem('pmis_user');
    navigate('/', { replace: true });
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar
        active={pageHandle?.sidebarKey}
        allowedModules={[
          'dashboard',
          'projects',
          'billing',
          'financial',
          'contracts',
          'vendors',
          'hr',
          'reports',
        ]}
        collapsed={collapsed}
        onChange={(item) => navigate(`/${item}`)}
        onToggle={() => setCollapsed((value) => !value)}
        user={user}
        onLogout={handleLogout}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          title={topbar?.title ?? 'MRVC PMIS'}
          subtitle={topbar?.subtitle}
          user={user}
          onLogout={handleLogout}
        />

        <main className="min-w-0 flex-1 overflow-y-auto">
          {moduleIntro && (
            <section className="border-b border-gray-200 bg-white px-6 py-4">
              <Link
                to="/dashboard"
                className="mb-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#084192] hover:text-blue-700"
              >
                <ArrowLeft size={15} aria-hidden="true" />
                Back to Dashboard
              </Link>

              <div className="flex items-center gap-3">
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-xl text-white"
                  style={{ backgroundColor: moduleIntro.color }}
                >
                  {ModuleIcon && <ModuleIcon size={20} aria-hidden="true" />}
                </span>

                <div>
                  <h2 className="text-lg font-bold text-gray-800">{topbar.title}</h2>
                  <p className="text-xs text-gray-500">{moduleIntro.description}</p>
                </div>
              </div>

              <ul className="mt-3 flex flex-wrap gap-2">
                {moduleIntro.capabilities.map((capability) => (
                  <li
                    key={capability}
                    className="rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-semibold text-gray-600"
                  >
                    {capability}
                  </li>
                ))}
              </ul>
            </section>
          )}
          <Outlet />
        </main>
      </div>
    </div>
  );
}