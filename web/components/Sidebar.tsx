'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/', label: 'Dashboard', icon: '⊞', emoji: true },
  { href: '/leads', label: 'Leads', icon: '⭐', emoji: true },
  { href: '/contacts', label: 'Contacts', icon: '👥', emoji: true },
  { href: '/clients', label: 'Clients', icon: '🤝', emoji: true },
  { href: '/calendar', label: 'Calendar', icon: '📅', emoji: true },
  { href: '/tasks', label: 'Tasks', icon: '✓', emoji: false },
  { href: '/notes', label: 'Notes', icon: '📝', emoji: true },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-56 min-h-screen bg-white border-r border-[#E5E5EA] flex flex-col">
      {/* Logo / Brand */}
      <div className="px-5 py-5 border-b border-[#E5E5EA]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-sm font-bold"
               style={{ background: 'linear-gradient(135deg, #007AFF, #5856D6)' }}>
            RE
          </div>
          <div>
            <p className="text-sm font-semibold text-[#1C1C1E] leading-tight">Realtor CRM</p>
            <p className="text-[10px] text-[#636366]">Alex Thompson</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-3 px-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl mb-0.5 text-sm font-medium transition-all ${
                isActive
                  ? 'bg-[#EBF5FF] text-[#007AFF]'
                  : 'text-[#636366] hover:bg-[#F2F2F7] hover:text-[#1C1C1E]'
              }`}
            >
              <span className={`text-lg leading-none ${item.emoji ? '' : 'font-bold text-xl'}`}>
                {item.icon}
              </span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* AI Orb hint */}
      <div className="px-4 py-4 border-t border-[#E5E5EA]">
        <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl cursor-pointer hover:bg-[#F2F2F7] transition-all">
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs"
               style={{ background: 'linear-gradient(135deg, #5856D6, #007AFF)' }}>
            AI
          </div>
          <span className="text-sm font-medium text-[#5856D6]">AI Assistant</span>
        </div>
        <div className="mt-3 px-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#34C759]"></div>
            <span className="text-[11px] text-[#636366]">Prototype Mode</span>
          </div>
          <p className="text-[10px] text-[#AEAEB2] mt-0.5">Mock data — no backend</p>
        </div>
      </div>
    </aside>
  );
}
