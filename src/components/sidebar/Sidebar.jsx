import { useNavigate } from 'react-router-dom';
import { sidebarMenu } from '../../config/sidebarMenu.config';
import { useSidebarState } from '../../hooks/useSidebarState';
import SidebarToggle from './SidebarToggle';
import SidebarItem from './SidebarItem';

export default function Sidebar() {
  const { isCollapsed, toggleSidebar } = useSidebarState();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <aside
      className={`h-full bg-white border-r border-neutral-200 transition-all duration-200 flex flex-col ${
        isCollapsed ? 'w-16' : 'w-60'
      }`}
    >
      <div className="flex items-center justify-between p-4 border-b border-neutral-200">
        {!isCollapsed && (
          <img
            src="https://hella.4techbugs.in/light/assetsm/images/logo.png"
            alt="Project Logo"
            className="h-8 object-contain"
          />
        )}
        <SidebarToggle isCollapsed={isCollapsed} onToggle={toggleSidebar} />
      </div>

      <nav className="flex-1 overflow-y-auto p-2 space-y-2">
        {sidebarMenu.map((item) => (
          <SidebarItem
            key={item.id}
            item={item}
            isCollapsed={isCollapsed}
            onLogout={handleLogout}
          />
        ))}
      </nav>
    </aside>
  );
}