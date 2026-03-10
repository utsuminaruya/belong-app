'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';
import { useRouter } from 'next/navigation';
import { Mail, Lock, Eye, EyeOff, AlertCircle, CheckCircle2, ArrowRight, User } from 'lucide-react';

function PasswordStrength({ password }: { password: string }) {
  const checks = [
    { label: '8文字以上', met: password.length >= 8 },
    { label: '大文字を含む', met: /[A-Z]/.test(password) },
    { label: '数字を含む', met: /[0-9]/.test(password) },
  ];
  const score = checks.filter((c) => c.met).length;
  const colors = ['bg-red-400', 'bg-yellow-400', 'bg-green-400', 'bg-primary'];

  if (!password) return null;

  return (
    <div className="mt-2 space-y-1.5">
      <div className="flex gap-1">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={[
              'h-1 flex-1 rounded-full transition-all duration-300',
              i < score ? colors[score] : 'bg-gray-200',
            ].join(' ')}
          />
        ))}
      </div>
      <div className="flex gap-3 flex-wrap">
        {checks.map(({ label, met }) => (
          <span
            key={label}
            className={[
              'flex items-center gap-1 text-xs',
              met ? 'text-primary' : 'text-gray-400',
            ].join(' ')}
          >
            <CheckCircle2 size={11} />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function RegisterPage() {
  const t = useTranslations('auth');
  const tCommon = useTranslations('common');
  const locale = useLocale();
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (!name || !email || !password || !confirmPassword) {
      setError('すべての項目を入力してください。');
      return;
    }
    if (password !== confirmPassword) {
      setError('パスワードが一致しません。');
      return;
    }
    if (password.length < 8) {
      setError('パスワードは8文字以上で入力してください。');
      return;
    }
    if (!agreedToTerms) {
      setError('利用規約に同意してください。');
      return;
    }

    setLoading(true);
    try {
      // TODO: integrate Supabase auth
      await new Promise((r) => setTimeout(r, 1000));
      router.push(`/${locale}/onboarding`);
    } catch {
      setError('登録に失敗しました。もう一度お試しください。');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-2xl font-display font-bold text-dark mb-1">
          {t('registerTitle')}
        </h1>
        <p className="text-sm text-gray-500">無料で始めましょう！</p>
      </div>

      {/* Social sign-in */}
      <div className="space-y-2.5 mb-5">
        <button
          type="button"
          className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl font-medium text-white text-sm transition-all duration-200 hover:opacity-90 active:scale-[0.98] shadow-md hover:shadow-lg"
          style={{ backgroundColor: '#06C755' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
            <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63.349 0 .631.285.631.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.348 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314" />
          </svg>
          LINEで新規登録
        </button>

        <button
          type="button"
          className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl font-medium text-white text-sm transition-all duration-200 hover:opacity-90 active:scale-[0.98] shadow-md hover:shadow-lg"
          style={{ backgroundColor: '#1877F2' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>
          Facebookで新規登録
        </button>
      </div>

      {/* Divider */}
      <div className="relative flex items-center mb-5">
        <div className="flex-1 border-t border-gray-200" />
        <span className="mx-4 text-xs text-gray-400 bg-white px-2">{t('orContinueWith')}</span>
        <div className="flex-1 border-t border-gray-200" />
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="flex items-start gap-2.5 p-3.5 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-dark mb-1.5">
            お名前
          </label>
          <div className="relative">
            <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="山田 太郎"
              className="input-field pl-10"
              autoComplete="name"
              required
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-dark mb-1.5">
            {t('email')}
          </label>
          <div className="relative">
            <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="input-field pl-10"
              autoComplete="email"
              required
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium text-dark mb-1.5">
            {t('password')}
          </label>
          <div className="relative">
            <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="input-field pl-10 pr-10"
              autoComplete="new-password"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((p) => !p)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          <PasswordStrength password={password} />
        </div>

        {/* Confirm Password */}
        <div>
          <label className="block text-sm font-medium text-dark mb-1.5">
            {t('confirmPassword')}
          </label>
          <div className="relative">
            <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type={showConfirm ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className={[
                'input-field pl-10 pr-10',
                confirmPassword && password !== confirmPassword
                  ? 'border-red-300 focus:border-red-400 focus:ring-red-200'
                  : '',
              ].join(' ')}
              autoComplete="new-password"
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirm((p) => !p)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {confirmPassword && password !== confirmPassword && (
            <p className="mt-1 text-xs text-red-500">パスワードが一致しません</p>
          )}
        </div>

        {/* Terms checkbox */}
        <div className="flex items-start gap-3 pt-1">
          <div className="relative mt-0.5">
            <input
              type="checkbox"
              id="terms"
              checked={agreedToTerms}
              onChange={(e) => setAgreedToTerms(e.target.checked)}
              className="w-4 h-4 accent-primary cursor-pointer"
            />
          </div>
          <label htmlFor="terms" className="text-sm text-gray-600 leading-relaxed cursor-pointer">
            <Link href="/terms" locale={locale} className="text-primary hover:underline font-medium">
              利用規約
            </Link>
            {'・'}
            <Link href="/privacy" locale={locale} className="text-primary hover:underline font-medium">
              プライバシーポリシー
            </Link>
            に同意します
          </label>
        </div>

        <button
          type="submit"
          disabled={loading || !agreedToTerms}
          className="w-full flex items-center justify-center gap-2 py-3.5 px-6 bg-primary text-white font-medium rounded-xl hover:bg-primary-600 active:scale-[0.98] transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              {tCommon('loading')}
            </>
          ) : (
            <>
              無料で登録する
              <ArrowRight size={16} />
            </>
          )}
        </button>
      </form>

      {/* Login link */}
      <p className="text-center text-sm text-gray-500 mt-5">
        {t('hasAccount')}{' '}
        <Link
          href="/login"
          locale={locale}
          className="text-primary font-medium hover:underline"
        >
          {tCommon('login')}
        </Link>
      </p>
    </div>
  );
}
