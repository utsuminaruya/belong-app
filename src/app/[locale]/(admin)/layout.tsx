import React from 'react';
import Link from 'next/link';
import {
  LayoutDashboard,
  Users,
  MessageSquare,
  Calendar,
  TrendingUp,
  Settings,
  Shield,
  UsersRound,
} from 'lucide-react';

const navItems = [
  {
    href: 'dashboard',
    label: 'ダッシュボード',
    icon: LayoutDashboard,
  },
  {
    href: 'users',
    label: 'ユーザー管理',
    icon: Users,
  },
  {
    href: 'community',
    label: 'コミュニティ',
    icon: UsersRound,
  },
  {
    href: 'events',
    label: 'イベント',
    icon: Calendar,
  },
  {
    href: 'chat-logs',
    label: 'AIチャットログ',
    icon: MessageSquare,
  },
  {
    href: 'revenue',
    label: '収益',
    icon: TrendingUp,
  },
  {
    href: 'settings',
    label: '設定',
    icon: Settings,
  },
];

export default function AdminLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const { locale } = params;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-dark text-white flex flex-col shrink-0">
        {/* Logo / Brand */}
        <div className="p-5 border-b border-white/10">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
              <span className="text-white font-bold text-sm">B</span>
            </div>
            <span className="font-display font-bold text-lg tracking-wide text-white">
              Belong
            </span>
          </div>
          <div className="flex items-center gap-1.5 ml-10">
            <Shield size={11} className="text-accent" />
            <span className="text-xs text-gray-400 font-medium tracking-widest uppercase">
              Admin
            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={`/${locale}/admin/${item.href}`}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-colors group"
              >
                <Icon
                  size={18}
                  className="text-gray-400 group-hover:text-primary-300 transition-colors shrink-0"
                />
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary-700 flex items-center justify-center shrink-0">
              <span className="text-xs font-bold text-white">管</span>
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-white truncate">管理者</p>
              <p className="text-xs text-gray-400 truncate">admin@belong.jp</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header Bar */}
        <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-2">
            <Shield size={16} className="text-primary" />
            <span className="text-sm font-semibold text-dark">管理者ダッシュボード</span>
            <span className="text-gray-300 mx-1">|</span>
            <span className="text-xs text-gray-400">Belong Admin Panel</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              稼働中
            </span>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
