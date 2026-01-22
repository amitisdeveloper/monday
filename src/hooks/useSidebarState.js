import { useState, useEffect } from 'react';

const SIDEBAR_COLLAPSED_KEY = 'sidebarCollapsed';

export function useSidebarState() {
  const [isCollapsed, setIsCollapsed] = useState(() => {
    const stored = localStorage.getItem(SIDEBAR_COLLAPSED_KEY);
    return stored ? JSON.parse(stored) : false;
  });

  const toggleSidebar = () => {
    setIsCollapsed(prev => {
      const newValue = !prev;
      localStorage.setItem(SIDEBAR_COLLAPSED_KEY, JSON.stringify(newValue));
      return newValue;
    });
  };

  return {
    isCollapsed,
    toggleSidebar
  };
}