export const ALL_MODULES = [
  'dashboard',
  'projects',
  'billing',
  'financial',
  'contracts',
  'vendors',
  'hr',
  'reports',
];

export const USERS = [
  {
    username: 'admin',
    aliases: ['admin_user'],
    password: 'admin',
    name: 'admin',
    role: 'admin',
    modules: ALL_MODULES,
  },
  {
    username: 'finance_user',
    password: 'finance123',
    name: 'finance_user',
    role: 'Finance',
    modules: ['dashboard', 'projects', 'billing', 'financial', 'reports'],
  },
  {
    username: 'hr_user',
    password: 'hr123',
    name: 'hr_user',
    role: 'Human Resources',
    modules: ['dashboard', 'hr', 'reports'],
  },
  {
    username: 'project_manager',
    password: 'pm123',
    name: 'project_manager',
    role: 'Project Manager',
    modules: ['dashboard', 'projects', 'contracts', 'vendors'],
  },
  {
    username: 'viewer_user',
    password: 'view123',
    name: 'viewer_user',
    role: 'Viewer',
    modules: ['dashboard', 'reports'],
  },
];

export function authenticate(username, password) {
  const login = username.trim().toLowerCase();
  const found = USERS.find(
    (u) => (u.username === login || u.aliases?.includes(login)) && u.password === password
  );
  if (!found) return null;
  const { password: _password, aliases: _aliases, ...user } = found;
  return user;
}
