import { Link, useLocation } from 'react-router-dom';
import { Home, MessageSquare, BookOpen, PenTool, Settings, User } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const links = [
    { to: '/dashboard', icon: Home, label: 'Dashboard' },
    { to: '/chatbot', icon: MessageSquare, label: 'AI Tutor' },
    { to: '/notes', icon: BookOpen, label: 'Study Notes' },
    { to: '/quiz', icon: PenTool, label: 'Quiz Generator' },
    { to: '/profile', icon: User, label: 'Profile' },
    { to: '/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <aside className="w-64 bg-surface border-r border-white/10 hidden md:flex flex-col">
      <div className="p-4 border-b border-white/10">
        <h2 className="text-xl font-bold text-primary">Mentora</h2>
      </div>
      <nav className="flex-1 py-4">
        <ul className="space-y-1">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.to;
            return (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={`flex items-center gap-3 px-6 py-3 text-sm font-medium transition-colors ${
                    isActive 
                      ? 'text-primary bg-primary/10 border-r-2 border-primary' 
                      : 'text-text-secondary hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon size={18} />
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
