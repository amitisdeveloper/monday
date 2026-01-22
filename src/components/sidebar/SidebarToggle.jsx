import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function SidebarToggle({ isCollapsed, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className="flex items-center justify-center w-8 h-8 rounded-md hover:bg-neutral-100 transition-colors"
      aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
    >
      {isCollapsed ? (
        <ChevronRight className="w-4 h-4 text-neutral-600" />
      ) : (
        <ChevronLeft className="w-4 h-4 text-neutral-600" />
      )}
    </button>
  );
}