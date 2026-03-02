import { Bell, Moon, Sun, Search } from 'lucide-react';
import { useThemeStore } from '../../store/themeStore';

interface TopBarProps {
  breadcrumb?: string;
}

export default function TopBar({ breadcrumb = '首页' }: TopBarProps) {
  const { theme, toggleTheme } = useThemeStore();

  return (
    <header className="h-14 flex items-center justify-between px-6 border-b border-white/6">
      <div className="text-sm text-zinc-400">{breadcrumb}</div>

      <button
        className="flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
        style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
      >
        <Search className="w-4 h-4" />
        <span>搜索...</span>
        <kbd className="ml-4 text-xs px-1.5 py-0.5 rounded border border-white/10 text-zinc-600">
          ⌘K
        </kbd>
      </button>

      <div className="flex items-center gap-3">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg text-zinc-400 hover:bg-white/5 hover:text-white transition-colors"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        <button className="relative p-2 rounded-lg text-zinc-400 hover:bg-white/5 hover:text-white transition-colors">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-indigo-500 rounded-full pulse-dot" />
        </button>

        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-xs font-medium text-white cursor-pointer">
          B
        </div>
      </div>
    </header>
  );
}
