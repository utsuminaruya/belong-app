'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import {
  TreePine,
  Users,
  Calendar,
  MessageCircle,
  CreditCard,
  Menu,
  X,
  Globe,
  ChevronDown,
  Check,
} from 'lucide-react';
import { useLocale } from 'next-intl';
import { useRouter } from 'next/navigation';
import { locales, localeNames, type Locale } from '@/lib/i18n';

const localeFlags: Record<Locale, string> = {
  ja: '🇯🇵',
  en: '🇺🇸',
  vi: '🇻🇳',
  zh: '🇨🇳',
  id: '🇮🇩',
  my: '🇲🇲',
};

export default function Navbar() {
  const t = useTranslations('common');
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  function switchLocale(newLocale: Locale) {
    if (newLocale === locale) {
      setLangOpen(false);
      return;
    }
    const segments = pathname.split('/');
    if (locales.includes(segments[1] as Locale)) {
      segments[1] = newLocale;
    } else {
      segments.splice(1, 0, newLocale);
    }
    router.push(segments.join('/'));
    setLangOpen(false);
  }

  const navLinks = [
    { href: '/community', label: t('community'), icon: Users },
    { href: '/events', label: t('events'), icon: Calendar },
    { href: '/ai-chat', label: t('aiChat'), icon: MessageCircle },
    { href: '/pricing', label: '料金プラン', icon: CreditCard },
  ];

  return (
    <>
      <header
        className={[
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md'
            : 'bg-transparent',
        ].join(' ')}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" locale={locale} className="flex items-center gap-2 group">
              <div className="relative">
                <TreePine
                  size={28}
                  className="text-primary group-hover:scale-110 transition-transform duration-200"
                  strokeWidth={1.5}
                />
              </div>
              <span className="text-2xl font-display font-bold bg-gradient-to-r from-primary to-primary-400 bg-clip-text text-transparent">
                Belong
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  locale={locale}
                  className={[
                    'flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200',
                    scrolled
                      ? 'text-dark hover:bg-primary-50 hover:text-primary'
                      : 'text-dark/80 hover:text-primary hover:bg-white/60',
                  ].join(' ')}
                >
                  <Icon size={15} />
                  {label}
                </Link>
              ))}
            </nav>

            {/* Right side: Language + Auth */}
            <div className="hidden md:flex items-center gap-3">
              {/* Language switcher */}
              <div className="relative">
                <button
                  onClick={() => setLangOpen((p) => !p)}
                  className={[
                    'flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200',
                    'border',
                    scrolled
                      ? 'border-gray-200 bg-white text-dark hover:bg-gray-50'
                      : 'border-white/30 bg-white/20 text-dark hover:bg-white/40',
                  ].join(' ')}
                  aria-expanded={langOpen}
                  aria-label="言語切替"
                >
                  <Globe size={15} className="text-primary" />
                  <span>{localeFlags[locale]}</span>
                  <span className="hidden lg:inline text-xs">{localeNames[locale]}</span>
                  <ChevronDown
                    size={13}
                    className={[
                      'text-gray-400 transition-transform duration-200',
                      langOpen ? 'rotate-180' : '',
                    ].join(' ')}
                  />
                </button>

                {langOpen && (
                  <ul
                    role="listbox"
                    className="absolute right-0 mt-2 w-48 py-1 bg-white rounded-xl border border-gray-200 shadow-xl z-50"
                  >
                    {locales.map((loc) => {
                      const isActive = loc === locale;
                      return (
                        <li key={loc} role="option" aria-selected={isActive}>
                          <button
                            onClick={() => switchLocale(loc)}
                            className={[
                              'w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors',
                              isActive
                                ? 'bg-primary-50 text-primary font-medium'
                                : 'text-dark hover:bg-gray-50',
                            ].join(' ')}
                          >
                            <span>{localeFlags[loc]}</span>
                            <span className="flex-1 text-left">{localeNames[loc]}</span>
                            {isActive && <Check size={14} className="text-primary" />}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              <Link
                href="/login"
                locale={locale}
                className="px-4 py-2 text-sm font-medium text-primary border border-primary rounded-xl hover:bg-primary-50 transition-all duration-200"
              >
                {t('login')}
              </Link>
              <Link
                href="/register"
                locale={locale}
                className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-xl hover:bg-primary-600 transition-all duration-200 shadow-md hover:shadow-lg"
              >
                {t('register')}
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen((p) => !p)}
              className={[
                'md:hidden p-2 rounded-xl transition-all duration-200',
                scrolled ? 'text-dark hover:bg-gray-100' : 'text-dark hover:bg-white/30',
              ].join(' ')}
              aria-label={mobileOpen ? '閉じる' : 'メニューを開く'}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
            <div className="px-4 py-4 space-y-1">
              {navLinks.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  locale={locale}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-dark hover:bg-primary-50 hover:text-primary transition-all duration-200 text-sm font-medium"
                >
                  <Icon size={18} className="text-primary" />
                  {label}
                </Link>
              ))}

              <div className="border-t border-gray-100 pt-3 mt-3 space-y-2">
                {/* Mobile Language options */}
                <div className="px-4 py-2">
                  <p className="text-xs text-gray-500 mb-2 font-medium">言語 / Language</p>
                  <div className="flex flex-wrap gap-2">
                    {locales.map((loc) => (
                      <button
                        key={loc}
                        onClick={() => {
                          switchLocale(loc);
                          setMobileOpen(false);
                        }}
                        className={[
                          'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                          loc === locale
                            ? 'bg-primary text-white'
                            : 'bg-gray-100 text-dark hover:bg-primary-50 hover:text-primary',
                        ].join(' ')}
                      >
                        <span>{localeFlags[loc]}</span>
                        <span>{localeNames[loc]}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <Link
                  href="/login"
                  locale={locale}
                  className="block text-center px-4 py-3 text-sm font-medium text-primary border-2 border-primary rounded-xl hover:bg-primary-50 transition-all duration-200"
                >
                  {t('login')}
                </Link>
                <Link
                  href="/register"
                  locale={locale}
                  className="block text-center px-4 py-3 text-sm font-medium text-white bg-primary rounded-xl hover:bg-primary-600 transition-all duration-200 shadow-md"
                >
                  {t('register')}
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Backdrop for language dropdown */}
      {langOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setLangOpen(false)}
        />
      )}
    </>
  );
}
