import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Gauge,
  Mail,
  Calendar,
  User,
  Layers,
  Shuffle,
  LogOut
} from 'lucide-react';
import SidebarSubmenu from './SidebarSubmenu';

const iconMap = {
  speedometer: Gauge,
  envelope: Mail,
  calendar: Calendar,
  user: User,
  layers: Layers,
  shuffle: Shuffle,
  'log-out': LogOut
};

export default function SidebarItem({ item, isCollapsed, onLogout }) {
  const [isSubmenuOpen, setIsSubmenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const IconComponent = iconMap[item.icon];
  const isActive = location.pathname === item.route || (item.submenu && item.submenu.some(sub => location.pathname === sub.route));

  const handleClick = () => {
    if (item.action === 'logout') {
      onLogout();
    } else if (item.submenu) {
      setIsSubmenuOpen(!isSubmenuOpen);
    } else {
      navigate(item.route);
    }
  };

  return (
    <div>
      <button
        onClick={handleClick}
        className={`w-full flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
          isActive
            ? 'bg-primary-50 text-primary-600'
            : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900'
        } ${isCollapsed ? 'justify-center' : ''}`}
        title={isCollapsed ? item.label : undefined}
      >
        {IconComponent && <IconComponent className="w-5 h-5 flex-shrink-0" />}
        {!isCollapsed && <span className="text-sm font-medium">{item.label}</span>}
      </button>
      {item.submenu && (
        <SidebarSubmenu
          submenu={item.submenu}
          isCollapsed={isCollapsed}
          isOpen={isSubmenuOpen}
          onToggle={() => setIsSubmenuOpen(!isSubmenuOpen)}
          label={item.label}
        />
      )}
    </div>
  );
}