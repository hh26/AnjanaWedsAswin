import React from 'react';
import { Calendar, MapPin, Navigation } from 'lucide-react';

interface QuickNavProps {
  visible: boolean;
}

/**
 * Vertical floating icon rail on the bottom-left:
 * - Phone/touch: compact icon-only vertical buttons
 * - Desktop (hover: hover): expands smoothly on hover to show text labels
 */
export const QuickNav: React.FC<QuickNavProps> = ({ visible }) => {
  if (!visible) return null;

  const links = [
    { href: '#events', label: 'Events', icon: <Calendar className="h-4 w-4 shrink-0" /> },
    { href: '#location', label: 'Venue', icon: <MapPin className="h-4 w-4 shrink-0" /> },
    { href: '#travel', label: 'Travel', icon: <Navigation className="h-4 w-4 shrink-0" /> },
  ];

  return (
    <nav
      aria-label="Quick section navigation"
      className="fixed bottom-5 left-3 sm:left-5 z-40 flex flex-col items-start gap-2"
    >
      {links.map((item) => (
        <a
          key={item.href}
          href={item.href}
          aria-label={item.label}
          title={item.label}
          className="quick-nav-item btn-temple group inline-flex items-center rounded-full border border-[#ebd38a]/75 bg-[#042244]/90 p-2.5 text-[#ebd38a] shadow-[0_6px_18px_rgba(0,0,0,0.45)] backdrop-blur-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ebd38a]"
        >
          {item.icon}
          <span className="quick-nav-label overflow-hidden whitespace-nowrap text-xs font-medium tracking-wide">
            {item.label}
          </span>
        </a>
      ))}
    </nav>
  );
};
