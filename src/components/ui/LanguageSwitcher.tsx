'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useLocale } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { locales, localeNames, type Locale } from '@/lib/i18n';

const localeFlags: Record<Locale, string> = {
  ja: '\uD83C\uDDEF\uD83C\uDDF5',
  en: '\uD83C\uDDFA\uD83C\uDDF8',
  vi: '\uD83C\uDDFB\uD83C\uDDF3',
  zh: '\uD83C\uDDE8\uD83C\uDDF3',
  id: '\uD83C\uDDEE\uD83C\uDDE9',
  my: '\uD83C\uDDF2\uD83C\uDDF2',
};

export interface LanguageSwitcherProps {
  className?: string;
}

export default function LanguageSwitcher({
  className = '',
}: LanguageSwitcherProps) {
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close on Escape key
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setIsOpen(false);
    }
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  function switchLocale(newLocale: Locale) {
    if (newLocale === locale) {
      setIsOpen(false);
      return;
    }
    // Replace the locale segment in the current path
    const segments = pathname.split('/');
    if (locales.includes(segments[1] as Locale)) {
      segments[1] = newLocale;
    } else {
      segments.splice(1, 0, newLocale);
    }
    router.push(segments.join('/'));
    setIsOpen(false);
  }

  return (
    <div ref={dropdownRef} className={['relative', className].join(' ')}>
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className={[
          'inline-flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium',
          'border border-gray-200 bg-white text-dark',
          'hover:bg-gray-50 transition-all duration-200',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20',
        ].join(' ')}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label="Switch language"
      >
        <Globe size={16} className="text-primary" />
        <span>{localeFlags[locale]}</span>
        <span className="hidden sm:inline">{localeNames[locale]}</span>
        <ChevronDown
          size={14}
          className={[
            'text-gray-400 transition-transform duration-200',
            isOpen ? 'rotate-180' : '',
          ].join(' ')}
        />
      </button>

      {isOpen && (
        <ul
          role="listbox"
          aria-label="Select language"
          className={[
            'absolute right-0 mt-2 w-52 py-1',
            'bg-white rounded-xl border border-gray-200 shadow-lg',
            'z-50 overflow-hidden',
          ].join(' ')}
        >
          {locales.map((loc) => {
            const isActive = loc === locale;
            return (
              <li key={loc} role="option" aria-selected={isActive}>
                <button
                  onClick={() => switchLocale(loc)}
                  className={[
                    'w-full flex items-center gap-3 px-4 py-2.5 text-sm',
                    'transition-colors duration-150',
                    isActive
                      ? 'bg-primary-50 text-primary font-medium'
                      : 'text-dark hover:bg-gray-50',
                  ].join(' ')}
                >
                  <span className="text-base">{localeFlags[loc]}</span>
                  <span className="flex-1 text-left">{localeNames[loc]}</span>
                  {isActive && <Check size={16} className="text-primary" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
