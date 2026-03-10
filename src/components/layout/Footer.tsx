'use client';

import React from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';
import { TreePine, Globe, Twitter, Instagram, Facebook, Youtube, Mail } from 'lucide-react';
import { locales, localeNames, type Locale } from '@/lib/i18n';

const localeFlags: Record<Locale, string> = {
  ja: '🇯🇵',
  en: '🇺🇸',
  vi: '🇻🇳',
  zh: '🇨🇳',
  id: '🇮🇩',
  my: '🇲🇲',
};

export default function Footer() {
  const t = useTranslations('common');
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();

  function switchLocale(newLocale: Locale) {
    if (newLocale === locale) return;
    const segments = pathname.split('/');
    if (locales.includes(segments[1] as Locale)) {
      segments[1] = newLocale;
    } else {
      segments.splice(1, 0, newLocale);
    }
    router.push(segments.join('/'));
  }

  const serviceLinks = [
    { href: '/community', label: t('community') },
    { href: '/events', label: t('events') },
    { href: '/ai-chat', label: t('aiChat') },
    { href: '/pricing', label: '料金プラン' },
  ];

  const supportLinks = [
    { href: '/help', label: 'ヘルプセンター' },
    { href: '/faq', label: 'よくある質問' },
    { href: '/contact', label: 'お問い合わせ' },
    { href: '/onboarding', label: '初めての方へ' },
  ];

  const legalLinks = [
    { href: '/terms', label: '利用規約' },
    { href: '/privacy', label: 'プライバシーポリシー' },
    { href: '/tokushoho', label: '特定商取引法に基づく表記' },
    { href: '/cookie', label: 'Cookieポリシー' },
  ];

  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" locale={locale} className="flex items-center gap-2 mb-4 group w-fit">
              <TreePine
                size={28}
                className="text-primary-300 group-hover:scale-110 transition-transform duration-200"
                strokeWidth={1.5}
              />
              <span className="text-2xl font-display font-bold text-white">Belong</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
              {t('tagline')}<br />
              日本に暮らす外国人が、つながり・支援・成長できるプラットフォームです。
            </p>

            {/* Social links */}
            <div className="flex items-center gap-3">
              {[
                { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
                { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
                { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
                { icon: Youtube, href: 'https://youtube.com', label: 'YouTube' },
                { icon: Mail, href: 'mailto:support@belong.jp', label: 'メール' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center rounded-lg bg-white/10 text-gray-400 hover:bg-primary hover:text-white transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Service links */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              サービス
            </h3>
            <ul className="space-y-2.5">
              {serviceLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    locale={locale}
                    className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support links */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              サポート
            </h3>
            <ul className="space-y-2.5">
              {supportLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    locale={locale}
                    className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal links */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              法的情報
            </h3>
            <ul className="space-y-2.5">
              {legalLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    locale={locale}
                    className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Language switcher row */}
        <div className="border-t border-white/10 pt-8 mb-6">
          <div className="flex items-center gap-2 flex-wrap">
            <Globe size={14} className="text-gray-500" />
            <span className="text-xs text-gray-500 mr-2">言語選択:</span>
            {locales.map((loc) => (
              <button
                key={loc}
                onClick={() => switchLocale(loc)}
                className={[
                  'flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs transition-all duration-200',
                  loc === locale
                    ? 'bg-primary text-white'
                    : 'text-gray-400 hover:text-white hover:bg-white/10',
                ].join(' ')}
              >
                <span>{localeFlags[loc]}</span>
                <span>{localeNames[loc]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Belong株式会社. All rights reserved.
          </p>
          <p className="text-xs text-gray-600">
            Made with ❤️ for Japan's international community
          </p>
        </div>
      </div>
    </footer>
  );
}
