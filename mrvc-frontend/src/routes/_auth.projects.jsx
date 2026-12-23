import { FolderKanban } from 'lucide-react';
import Projects from '../pages/Projects.jsx';

export const handle = {
  sidebarKey: 'projects',
  topbar: {
    title: 'Projects',
    subtitle: 'Project portfolio and progress tracking',
  },
  moduleIntro: {
    description: 'End-to-end management of the project lifecycle from sanction to closure.',
    icon: FolderKanban,
    color: '#0f766e',
    capabilities: [
      'Project master register',
      'Work order & milestone tracking',
      'Physical progress updates',
      'Contractor performance',
      'Division-wise portfolio',
      'Project closure checklist',
    ],
  },
};

export default function ProjectsRoute() {
  return <Projects />;
}