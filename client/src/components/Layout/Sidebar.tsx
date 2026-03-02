import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Bell, Settings, User, ChevronLeft, ChevronRight, Zap } from 'lucide-react';

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  const navItems = [
    { path: '/', icon: Home, label: '首页' },
    { path: '/notifications', icon: Bell, label: '通知', badge: 3 },
    { path: '/subscription', icon: Settings, label: '订阅' },
  ];

  const bottomItems = [
    { path: '/profile', icon: User, label: '设置' },
  ];

  return (
    <aside
      className={`h-screen flex flex-col border-r border-white/6 transition-all duration-300 ${
        collapsed ? 'w-16' : 'w-60'
      }`}
      style={{ backgroundColor: '#18181B' }}
    >
      <div className="flex items-center gap-2 px-4 h-14 border-b border-white/6">
        <Zap className="w-5 h-5 text-indigo-400 shrink-0" />
        {!collapsed && (
          <span className="font-semibold text-sm gradient-text">TechPulse</span>
        )}
      </div>

      <nav className="flex-1 py-3 px-2 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                isActive
                  ? 'bg-white/8 text-white'
                  : 'text-zinc-400 hover:bg-white/5 hover:text-white'
              }`
            }
          >
            <item.icon className="w-4 h-4 shrink-0" />
            {!collapsed && <span>{item.label}</span>}
            {!collapsed && item.badge && (
              <span className="ml-auto bg-indigo-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {item.badge}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="py-3 px-2 space-y-1 border-t border-white/6">
        {bottomItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                isActive
                  ? 'bg-white/8 text-white'
                  : 'text-zinc-400 hover:bg-white/5 hover:text-white'
              }`
            }
          >
            <item.icon className="w-4 h-4 shrink-0" />
            {!collapsed && <span>{item.label}</span>}
          </NavLink>
        ))}

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-zinc-500 hover:bg-white/5 hover:text-zinc-300 transition-colors w-full"
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4 shrink-0" />
          ) : (
            <>
              <ChevronLeft className="w-4 h-4 shrink-0" />
              <span>收起</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
