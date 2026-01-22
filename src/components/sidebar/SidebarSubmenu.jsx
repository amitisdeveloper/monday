import { useState, useRef, useEffect } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function SidebarSubmenu({ submenu, isCollapsed, isOpen, onToggle, label }) {
  const [isSubmenuOpen, setIsSubmenuOpen] = useState(false);
  const navigate = useNavigate();
  const submenuRef = useRef(null);

  useEffect(() => {
    if (isCollapsed && isSubmenuOpen) {
      const handleClickOutside = (event) => {
        if (submenuRef.current && !submenuRef.current.contains(event.target)) {
          setIsSubmenuOpen(false);
        }
      };
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isCollapsed, isSubmenuOpen]);

  const handleItemClick = (route) => {
    navigate(route);
    setIsSubmenuOpen(false);
  };

  if (isCollapsed) {
    return (
      <div className="relative">
        <button
          onClick={() => setIsSubmenuOpen(!isSubmenuOpen)}
          className="w-full flex items-center justify-center p-2 rounded-md hover:bg-neutral-100 transition-colors"
          title={label}
        >
          <ChevronRight className="w-4 h-4 text-neutral-600" />
        </button>
        {isSubmenuOpen && (
          <div
            ref={submenuRef}
            className="absolute left-full top-0 ml-2 w-48 bg-white border border-neutral-200 rounded-md shadow-lg z-50"
          >
            <div className="py-1">
              {submenu.map((item, index) => (
                <button
                  key={index}
                  onClick={() => handleItemClick(item.route)}
                  className="w-full text-left px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div>
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-2 rounded-md hover:bg-neutral-100 transition-colors"
      >
        <span className="text-sm font-medium text-neutral-600">{label}</span>
        {isOpen ? (
          <ChevronDown className="w-4 h-4 text-neutral-600" />
        ) : (
          <ChevronRight className="w-4 h-4 text-neutral-600" />
        )}
      </button>
      {isOpen && (
        <div className="ml-4 mt-1 space-y-1">
          {submenu.map((item, index) => (
            <button
              key={index}
              onClick={() => navigate(item.route)}
              className="w-full text-left px-3 py-1 text-sm text-neutral-600 hover:bg-neutral-100 rounded-md"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}