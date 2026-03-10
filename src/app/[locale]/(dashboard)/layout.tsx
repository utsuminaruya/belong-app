'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import {
  Home,
  Users,
  Calendar,
  MessageCircle,
  Briefcase,
  User,
  Bell,
  Search,
  Menu,
  X,
} from 'lucide-react';

interface NavItem {
  labelKey: string;
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { labelKey: 'home', label: 'ホーム', href: '/home', icon: Home },
  { labelKey: 'community', label: 'コミュニティ', href: '/community', icon: Users },
  { labelKey: 'events', label: 'イベント', href: '/events', icon: Calendar },
  { labelKey: 'aiSupport', label: 'AIサポート', href: '/ai-support', icon: MessageCircle },
  { labelKey: 'career', label: 'キャリア', href: '/career', icon: Briefcase },
  { labelKey: 'profile', label: 'プロフィール', href: '/profile', icon: User },
];

const MOCK_NOTIFICATIONS = [
  { id: '1', text: '新しいコミュニティメッセージがあります', read: false },
  { id: '2', text: 'イベントのリマインダー：明日10:00', read: false },
  { id: '3', text: 'AIサポートの回答が届きました', read: true },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const unreadCount = MOCK_NOTIFICATIONS.filter((n) => !n.read).length;

  const isActive = (href: string) => pathname?.includes(href.replace('/', ''));

  return (
    <div className="min-h-screen bg-cream flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-white border-r border-gray-100 shadow-sm z-30">
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-gray-100">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
            <span className="text-white font-bold text-lg">B</span>
          </div>
          <span className="font-display font-bold text-xl text-primary tracking-wide">Belong</span>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                  active
                    ? 'bg-primary text-white shadow-md'
                    : 'text-gray-600 hover:bg-primary/10 hover:text-primary'
                }`}
              >
                <Icon
                  className={`w-5 h-5 flex-shrink-0 ${
                    active ? 'text-white' : 'text-gray-400 group-hover:text-primary'
                  }`}
                />
                <span className="font-medium text-sm">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* User Profile at bottom */}
        <div className="px-4 py-4 border-t border-gray-100">
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-sm">田</span>
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-dark truncate">田中 花子</p>
              <p className="text-xs text-gray-400 truncate">Tokyo, Japan</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Mobile drawer sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 w-64 bg-white shadow-xl z-50 transform transition-transform duration-300 lg:hidden ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
              <span className="text-white font-bold text-lg">B</span>
            </div>
            <span className="font-display font-bold text-xl text-primary">Belong</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <nav className="px-4 py-6 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  active
                    ? 'bg-primary text-white'
                    : 'text-gray-600 hover:bg-primary/10 hover:text-primary'
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span className="font-medium text-sm">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main content area */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        {/* Top Header */}
        <header className="sticky top-0 z-20 bg-white border-b border-gray-100 shadow-sm">
          <div className="flex items-center gap-3 px-4 py-3">
            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 text-gray-500"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Search bar */}
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                <input
                  type="text"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  placeholder="検索..."
                  className="w-full pl-9 pr-4 py-2 rounded-xl bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 ml-auto">
              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => setNotifOpen(!notifOpen)}
                  className="relative p-2 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  <Bell className="w-5 h-5 text-gray-600" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-secondary text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {/* Notifications dropdown */}
                {notifOpen && (
                  <div className="absolute right-0 top-full mt-2 w-72 bg-white rounded-2xl shadow-xl border border-gray-100 z-50 overflow-hidden">
                    <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                      <span className="font-semibold text-sm text-dark">通知</span>
                      <span className="text-xs text-primary font-medium cursor-pointer hover:underline">
                        すべて既読
                      </span>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {MOCK_NOTIFICATIONS.map((notif) => (
                        <div
                          key={notif.id}
                          className={`px-4 py-3 flex items-start gap-3 border-b border-gray-50 last:border-0 ${
                            !notif.read ? 'bg-primary/5' : ''
                          }`}
                        >
                          {!notif.read && (
                            <span className="mt-1.5 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                          )}
                          <p className={`text-xs text-gray-600 leading-relaxed ${!notif.read ? '' : 'ml-5'}`}>
                            {notif.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Avatar */}
              <Link href="/profile">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center cursor-pointer hover:ring-2 hover:ring-primary/30 transition-all">
                  <span className="text-white font-bold text-sm">田</span>
                </div>
              </Link>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto pb-20 lg:pb-0">
          {children}
        </main>

        {/* Mobile Bottom Tab Bar */}
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 shadow-lg z-20">
          <div className="flex items-center justify-around px-2 py-1.5">
            {NAV_ITEMS.slice(0, 5).map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-xl min-w-[44px] transition-all ${
                    active ? 'text-primary' : 'text-gray-400'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${active ? 'text-primary' : 'text-gray-400'}`} />
                  <span className={`text-[10px] font-medium ${active ? 'text-primary' : 'text-gray-400'}`}>
                    {item.label.length > 5 ? item.label.slice(0, 4) + '…' : item.label}
                  </span>
                  {active && (
                    <span className="w-1 h-1 rounded-full bg-primary absolute bottom-2" />
                  )}
                </Link>
              );
            })}
          </div>
        </nav>
      </div>

      {/* Close notifications when clicking outside */}
      {notifOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setNotifOpen(false)}
        />
      )}
    </div>
  );
}
