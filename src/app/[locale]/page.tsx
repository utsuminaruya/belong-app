'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';
import { motion, AnimatePresence, useInView, type Variants } from 'framer-motion';
import {
  Users,
  MessageCircle,
  Calendar,
  Briefcase,
  Star,
  Check,
  ChevronRight,
  Shield,
  Award,
  Clock,
  ArrowRight,
  Quote,
  Sparkles,
  TrendingUp,
  HeartHandshake,
  Zap,
  Crown,
  Globe,
  Heart,
} from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

// ---- Animation variants ----

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

function AnimatedSection({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      variants={stagger}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ---- Hero Section ----

function HeroSection() {
  const t = useTranslations('landing.hero');
  const tCommon = useTranslations('common');
  const locale = useLocale();
  const [count, setCount] = useState(0);

  useEffect(() => {
    const target = 280000;
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      setCount(Math.floor(current));
      if (current >= target) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background gradient */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            'linear-gradient(160deg, #FEFAE0 0%, #E8F5EE 35%, #C5E6D4 65%, #FEFAE0 100%)',
        }}
      />

      {/* Decorative blobs */}
      <div className="absolute top-24 left-[-100px] w-96 h-96 rounded-full bg-primary/10 blur-3xl z-0 animate-float" />
      <div className="absolute bottom-24 right-[-80px] w-80 h-80 rounded-full bg-secondary/10 blur-3xl z-0 animate-float" style={{ animationDelay: '1.5s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent/5 blur-3xl z-0" />

      {/* Floating badge */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="absolute top-24 right-6 sm:right-16 lg:right-24 z-10 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-2.5 border border-primary-100"
      >
        <div className="w-8 h-8 bg-primary-50 rounded-xl flex items-center justify-center">
          <Globe size={16} className="text-primary" />
        </div>
        <div>
          <p className="text-xs text-gray-500 leading-tight">在日外国人</p>
          <p className="font-bold text-primary text-sm leading-tight">
            {count >= 280000 ? '28万人以上' : `${Math.floor(count / 10000)}万人+`}が利用
          </p>
        </div>
      </motion.div>

      {/* Second floating badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-32 left-6 sm:left-16 z-10 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-2.5 border border-secondary/20"
      >
        <div className="w-8 h-8 bg-secondary/10 rounded-xl flex items-center justify-center">
          <Heart size={16} className="text-secondary" />
        </div>
        <div>
          <p className="text-xs text-gray-500 leading-tight">孤独感スコア</p>
          <p className="font-bold text-secondary text-sm leading-tight">平均42%改善</p>
        </div>
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-primary-100 rounded-full px-4 py-2 mb-8 shadow-sm"
        >
          <Sparkles size={14} className="text-accent" />
          <span className="text-sm font-medium text-primary">
            在日外国人のための居場所プラットフォーム
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-dark leading-tight mb-6"
        >
          <span className="block">ひとりじゃない。</span>
          <span
            className="block mt-1"
            style={{
              background: 'linear-gradient(135deg, #2D6A4F 0%, #40916C 40%, #F4845F 80%, #FFD166 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            ここが、あなたの居場所。
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-10 max-w-2xl mx-auto"
        >
          日本で暮らす外国人のための、つながり・支援・成長のプラットフォーム。
          <br className="hidden sm:block" />
          言語の壁を越えて、あなたの「居場所」を見つけましょう。
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/register"
            locale={locale}
            className="inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-primary-600 active:scale-[0.97] transition-all duration-200 shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40"
          >
            {tCommon('joinNow')}
            <ArrowRight size={20} />
          </Link>
          <Link
            href="/login"
            locale={locale}
            className="inline-flex items-center justify-center gap-2 bg-white text-primary border-2 border-primary px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-primary-50 active:scale-[0.97] transition-all duration-200 shadow-md"
          >
            {tCommon('login')}
          </Link>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="flex flex-wrap items-center justify-center gap-6 mt-12 text-sm text-gray-500"
        >
          {[
            { icon: Shield, text: '本人確認済み' },
            { icon: Globe, text: '6言語対応' },
            { icon: Clock, text: '24時間サポート' },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-1.5">
              <Icon size={15} className="text-primary" />
              <span>{text}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 z-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80L1440 80L1440 40C1200 80 960 0 720 40C480 80 240 0 0 40L0 80Z" fill="#FEFAE0" />
        </svg>
      </div>
    </section>
  );
}

// ---- Features Section ----

function FeaturesSection() {
  const t = useTranslations('landing.features');

  const features = [
    {
      icon: Users,
      title: t('community.title'),
      description: t('community.description'),
      color: 'bg-primary-50',
      iconColor: 'text-primary',
      border: 'border-primary-100',
      badge: '1,200+ コミュニティ',
    },
    {
      icon: MessageCircle,
      title: t('aiSupport.title'),
      description: t('aiSupport.description'),
      color: 'bg-secondary/10',
      iconColor: 'text-secondary',
      border: 'border-secondary/20',
      badge: '6言語対応',
    },
    {
      icon: Calendar,
      title: t('events.title'),
      description: t('events.description'),
      color: 'bg-accent/20',
      iconColor: 'text-amber-600',
      border: 'border-accent/30',
      badge: '毎週開催',
    },
    {
      icon: Briefcase,
      title: t('career.title'),
      description: t('career.description'),
      color: 'bg-blue-50',
      iconColor: 'text-blue-600',
      border: 'border-blue-100',
      badge: 'キャリア支援',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 bg-cream">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <motion.div variants={fadeUp} className="text-center mb-14">
            <span className="inline-block text-xs font-semibold text-primary uppercase tracking-widest bg-primary-50 px-4 py-1.5 rounded-full mb-4">
              Features
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-dark mb-4">
              あなたの日本生活を豊かにする<br className="hidden sm:block" />4つの機能
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              孤独を感じているあなたに、つながりと安心を届けます。
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {features.map(({ icon: Icon, title, description, color, iconColor, border, badge }) => (
              <motion.div
                key={title}
                variants={fadeUp}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className={`card border ${border} flex flex-col`}
              >
                <div className={`w-12 h-12 ${color} rounded-2xl flex items-center justify-center mb-4 shrink-0`}>
                  <Icon size={24} className={iconColor} />
                </div>
                <span className={`text-xs font-semibold ${iconColor} mb-2`}>{badge}</span>
                <h3 className="text-lg font-display font-bold text-dark mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed flex-1">{description}</p>
                <div className={`mt-4 flex items-center gap-1 text-sm font-medium ${iconColor}`}>
                  詳しく見る <ChevronRight size={14} />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ---- Loneliness Diagnosis Section ----

const QUESTIONS = [
  '仲間がいないと感じることはどれくらいありますか？',
  '疎外されていると感じることはどれくらいありますか？',
  '他の人から孤立していると感じることはどれくらいありますか？',
  'ひとりぼっちだと感じることはどれくらいありますか？',
  '友達を作ることが難しいと感じることはどれくらいありますか？',
];

const OPTIONS = [
  { label: '全くない', value: 1 },
  { label: 'めったにない', value: 2 },
  { label: '時々ある', value: 3 },
  { label: 'よくある', value: 4 },
  { label: 'いつもある', value: 5 },
];

function DiagnosisSection() {
  const t = useTranslations('landing.diagnosis');
  const tCommon = useTranslations('common');
  const locale = useLocale();

  const [started, setStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [score, setScore] = useState<number | null>(null);

  function handleAnswer(value: number) {
    const newAnswers = [...answers, value];
    setAnswers(newAnswers);
    if (currentQ < QUESTIONS.length - 1) {
      setCurrentQ((q) => q + 1);
    } else {
      const total = newAnswers.reduce((a, b) => a + b, 0);
      setScore(total);
    }
  }

  function reset() {
    setStarted(false);
    setCurrentQ(0);
    setAnswers([]);
    setScore(null);
  }

  const getResult = (s: number) => {
    if (s <= 10) return { level: 'low', text: t('result.low'), color: 'text-primary', bg: 'bg-primary-50', border: 'border-primary-100', emoji: '🌱' };
    if (s <= 18) return { level: 'medium', text: t('result.medium'), color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200', emoji: '🌤️' };
    return { level: 'high', text: t('result.high'), color: 'text-secondary', bg: 'bg-secondary/10', border: 'border-secondary/20', emoji: '🤝' };
  };

  return (
    <section className="py-20 px-4 sm:px-6 bg-gradient-to-br from-primary-50 via-white to-secondary/10">
      <div className="max-w-2xl mx-auto">
        <AnimatedSection>
          <motion.div variants={fadeUp} className="text-center mb-10">
            <span className="inline-block text-xs font-semibold text-secondary uppercase tracking-widest bg-secondary/10 px-4 py-1.5 rounded-full mb-4">
              Self Check
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-dark mb-4">
              {t('title')}
            </h2>
            <p className="text-gray-500 text-base">{t('description')}</p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="bg-white rounded-3xl shadow-xl shadow-primary/5 border border-primary-50 p-6 sm:p-8"
          >
            <AnimatePresence mode="wait">
              {!started ? (
                <motion.div
                  key="start"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="text-center py-8"
                >
                  <div className="w-20 h-20 bg-primary-50 rounded-3xl flex items-center justify-center mx-auto mb-6">
                    <HeartHandshake size={36} className="text-primary" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-dark mb-3">
                    5つの質問に答えるだけ
                  </h3>
                  <p className="text-gray-500 text-sm mb-8 max-w-xs mx-auto leading-relaxed">
                    所要時間：約1分。あなたの今の状態を確認してみましょう。
                  </p>
                  <button
                    onClick={() => setStarted(true)}
                    className="btn-primary inline-flex items-center gap-2 text-base"
                  >
                    <Sparkles size={18} />
                    {t('start')}
                  </button>
                </motion.div>
              ) : score !== null ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="text-center"
                >
                  {(() => {
                    const result = getResult(score);
                    const pct = Math.round(((score - 5) / 20) * 100);
                    return (
                      <>
                        <div className="text-5xl mb-4">{result.emoji}</div>
                        <h3 className="text-xl font-display font-bold text-dark mb-2">
                          チェック完了！
                        </h3>

                        {/* Score bar */}
                        <div className="mb-6">
                          <div className="flex justify-between text-xs text-gray-400 mb-1.5">
                            <span>低め</span>
                            <span className={`font-bold ${result.color}`}>スコア: {score}/25</span>
                            <span>高め</span>
                          </div>
                          <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                            <motion.div
                              className={`h-full rounded-full ${
                                result.level === 'low'
                                  ? 'bg-primary'
                                  : result.level === 'medium'
                                  ? 'bg-amber-400'
                                  : 'bg-secondary'
                              }`}
                              initial={{ width: 0 }}
                              animate={{ width: `${pct}%` }}
                              transition={{ duration: 0.8, delay: 0.2 }}
                            />
                          </div>
                        </div>

                        <div className={`${result.bg} ${result.border} border rounded-2xl p-5 text-left mb-6`}>
                          <p className={`text-sm leading-relaxed ${result.color} font-medium`}>
                            {result.text}
                          </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3">
                          <Link
                            href="/register"
                            locale={locale}
                            className="flex-1 btn-primary text-center inline-flex items-center justify-center gap-2"
                          >
                            <Users size={16} />
                            コミュニティに参加する
                          </Link>
                          <button
                            onClick={reset}
                            className="flex-1 btn-outline text-sm"
                          >
                            もう一度チェックする
                          </button>
                        </div>
                      </>
                    );
                  })()}
                </motion.div>
              ) : (
                <motion.div
                  key={`question-${currentQ}`}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Question header */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-sm font-medium text-gray-400">
                      質問 {currentQ + 1} / {QUESTIONS.length}
                    </span>
                    <div className="flex gap-1">
                      {QUESTIONS.map((_, i) => (
                        <div
                          key={i}
                          className={[
                            'h-1.5 w-8 rounded-full transition-all duration-300',
                            i < currentQ
                              ? 'bg-primary'
                              : i === currentQ
                              ? 'bg-primary/50'
                              : 'bg-gray-200',
                          ].join(' ')}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-lg font-display font-semibold text-dark mb-8 leading-relaxed">
                    {QUESTIONS[currentQ]}
                  </p>

                  <div className="space-y-3">
                    {OPTIONS.map(({ label, value }) => (
                      <button
                        key={value}
                        onClick={() => handleAnswer(value)}
                        className="w-full text-left px-5 py-3.5 rounded-xl border-2 border-gray-100 text-dark font-medium text-sm hover:border-primary hover:bg-primary-50 active:scale-[0.98] transition-all duration-200 flex items-center justify-between group"
                      >
                        <span>{label}</span>
                        <ChevronRight
                          size={16}
                          className="text-gray-300 group-hover:text-primary transition-colors"
                        />
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ---- Testimonials Section ----

function TestimonialsSection() {
  const t = useTranslations('landing.testimonials');

  const testimonials = [
    {
      name: 'グエン・ティ・ハン',
      country: 'ベトナム',
      flag: '🇻🇳',
      role: '看護師 / 埼玉県在住',
      text: '来日して3年、ずっと孤独を感じていました。Belongで同じベトナム人のコミュニティに参加して、友達ができました。今は毎週末みんなと集まっています。',
      rating: 5,
      avatar: 'NH',
      color: 'from-red-400 to-red-500',
    },
    {
      name: 'チャン・ウェイ',
      country: '中国',
      flag: '🇨🇳',
      role: 'エンジニア / 東京都在住',
      text: '日本語がまだ十分ではなく、役所の手続きに困っていました。AIチャットで中国語で相談でき、とても助かりました。',
      rating: 5,
      avatar: 'CW',
      color: 'from-yellow-400 to-orange-400',
    },
    {
      name: 'アンドレ・サントス',
      country: 'ブラジル',
      flag: '🇧🇷',
      role: '自動車工 / 愛知県在住',
      text: '日本でのキャリアに悩んでいた時、Belongのイベントで同じ業界の人と出会えました。今は転職にも成功し、とても感謝しています。',
      rating: 5,
      avatar: 'AS',
      color: 'from-green-400 to-teal-500',
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 bg-cream">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <motion.div variants={fadeUp} className="text-center mb-14">
            <span className="inline-block text-xs font-semibold text-primary uppercase tracking-widest bg-primary-50 px-4 py-1.5 rounded-full mb-4">
              Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-dark mb-4">
              {t('title')}
            </h2>
            <p className="text-gray-500 text-base">
              実際に使っている方々のリアルな声をお届けします。
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {testimonials.map((item) => (
              <motion.div
                key={item.name}
                variants={fadeUp}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="bg-white rounded-3xl shadow-md shadow-gray-100 border border-gray-50 p-6 flex flex-col"
              >
                <div className="flex items-start gap-3 mb-5">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white font-bold text-sm shrink-0`}>
                    {item.avatar}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="font-semibold text-dark text-sm">{item.name}</p>
                      <span className="text-base">{item.flag}</span>
                    </div>
                    <p className="text-xs text-gray-400">{item.role}</p>
                  </div>
                </div>

                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} size={14} className="text-accent fill-accent" />
                  ))}
                </div>

                <div className="relative flex-1">
                  <Quote size={20} className="text-primary-100 absolute -top-1 -left-1" />
                  <p className="text-sm text-gray-600 leading-relaxed pl-4">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Stats row */}
          <motion.div
            variants={fadeUp}
            className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6"
          >
            {[
              { value: '28万+', label: '利用者数', icon: Users },
              { value: '95%', label: '満足度', icon: Star },
              { value: '42%', label: '孤独感改善', icon: TrendingUp },
              { value: '1,200+', label: 'コミュニティ数', icon: Globe },
            ].map(({ value, label, icon: Icon }) => (
              <div key={label} className="text-center p-5 bg-white rounded-2xl shadow-sm border border-gray-50">
                <Icon size={20} className="text-primary mx-auto mb-2" />
                <p className="text-2xl font-display font-bold text-primary">{value}</p>
                <p className="text-xs text-gray-500 mt-0.5">{label}</p>
              </div>
            ))}
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ---- Pricing Section ----

function PricingSection() {
  const t = useTranslations('landing.pricing');
  const locale = useLocale();

  const plans = [
    {
      key: 'free',
      name: t('free.name'),
      price: t('free.price'),
      features: [t('free.features.0'), t('free.features.1'), t('free.features.2')],
      icon: Star,
      color: 'border-gray-200 bg-white',
      iconBg: 'bg-gray-50',
      iconColor: 'text-gray-400',
      cta: '無料で始める',
      ctaClass: 'btn-outline',
      recommended: false,
    },
    {
      key: 'basic',
      name: t('basic.name'),
      price: t('basic.price'),
      features: [t('basic.features.0'), t('basic.features.1'), t('basic.features.2'), t('basic.features.3')],
      icon: Zap,
      color: 'border-secondary/30 bg-secondary/5',
      iconBg: 'bg-secondary/10',
      iconColor: 'text-secondary',
      cta: 'BASICを選ぶ',
      ctaClass: 'btn-secondary',
      recommended: false,
    },
    {
      key: 'standard',
      name: t('standard.name'),
      price: t('standard.price'),
      features: [t('standard.features.0'), t('standard.features.1'), t('standard.features.2'), t('standard.features.3'), t('standard.features.4')],
      icon: HeartHandshake,
      color: 'border-primary bg-primary shadow-xl shadow-primary/10',
      iconBg: 'bg-white/20',
      iconColor: 'text-white',
      cta: 'STANDARDを選ぶ',
      ctaClass: 'bg-white text-primary font-semibold px-6 py-3 rounded-xl hover:bg-primary-50 transition-all duration-200 active:scale-95 shadow-md',
      recommended: true,
    },
    {
      key: 'premium',
      name: t('premium.name'),
      price: t('premium.price'),
      features: [t('premium.features.0'), t('premium.features.1'), t('premium.features.2'), t('premium.features.3'), t('premium.features.4'), t('premium.features.5')],
      icon: Crown,
      color: 'border-accent/50 bg-accent/5',
      iconBg: 'bg-accent/20',
      iconColor: 'text-amber-600',
      cta: 'PREMIUMを選ぶ',
      ctaClass: 'bg-accent text-dark font-semibold px-6 py-3 rounded-xl hover:bg-accent/80 transition-all duration-200 active:scale-95 shadow-md',
      recommended: false,
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 bg-gradient-to-b from-white to-primary-50/30">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <motion.div variants={fadeUp} className="text-center mb-14">
            <span className="inline-block text-xs font-semibold text-primary uppercase tracking-widest bg-primary-50 px-4 py-1.5 rounded-full mb-4">
              Pricing
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-dark mb-4">
              {t('title')}
            </h2>
            <p className="text-gray-500 text-base">
              まずは無料からお試しください。いつでもアップグレード・解約できます。
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-start"
          >
            {plans.map((plan) => {
              const Icon = plan.icon;
              const isHighlighted = plan.recommended;
              return (
                <motion.div
                  key={plan.key}
                  variants={fadeUp}
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                  className={[
                    'border-2 rounded-3xl p-6 flex flex-col relative',
                    plan.color,
                    isHighlighted ? 'scale-105 z-10' : '',
                  ].join(' ')}
                >
                  {isHighlighted && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-dark text-xs font-bold px-3 py-1 rounded-full">
                      人気No.1
                    </div>
                  )}

                  <div className={`w-10 h-10 ${plan.iconBg} rounded-xl flex items-center justify-center mb-4`}>
                    <Icon size={20} className={plan.iconColor} />
                  </div>

                  <h3 className={`font-display font-bold text-xl mb-1 ${isHighlighted ? 'text-white' : 'text-dark'}`}>
                    {plan.name}
                  </h3>
                  <div className="mb-5">
                    <span className={`text-3xl font-display font-bold ${isHighlighted ? 'text-white' : 'text-primary'}`}>
                      {plan.price.split('/')[0]}
                    </span>
                    <span className={`text-sm ${isHighlighted ? 'text-white/70' : 'text-gray-400'}`}>
                      /{plan.price.split('/')[1] || '月'}
                    </span>
                  </div>

                  <ul className="space-y-2.5 mb-6 flex-1">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${isHighlighted ? 'bg-white/20' : 'bg-primary-50'}`}>
                          <Check size={10} className={isHighlighted ? 'text-white' : 'text-primary'} />
                        </div>
                        <span className={`text-sm ${isHighlighted ? 'text-white/90' : 'text-gray-600'}`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/register"
                    locale={locale}
                    className={`block text-center ${plan.ctaClass}`}
                  >
                    {plan.cta}
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ---- Trust Section ----

function TrustSection() {
  const t = useTranslations('landing.trust');
  const locale = useLocale();

  return (
    <section className="py-20 px-4 sm:px-6 bg-dark text-white">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection>
          <motion.div variants={fadeUp} className="text-center mb-14">
            <span className="inline-block text-xs font-semibold text-primary-300 uppercase tracking-widest bg-primary-900/50 px-4 py-1.5 rounded-full mb-4">
              Trust & Safety
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">
              {t('title')}
            </h2>
          </motion.div>

          <motion.div
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14"
          >
            {[
              { icon: Shield, title: '本人確認', text: t('registration'), color: 'text-primary-300', bg: 'bg-primary-900/30' },
              { icon: HeartHandshake, title: '専門家サポート', text: t('nurse'), color: 'text-secondary', bg: 'bg-secondary/10' },
              { icon: Clock, title: '24時間対応', text: t('support'), color: 'text-accent', bg: 'bg-accent/10' },
            ].map(({ icon: Icon, title, text, color, bg }) => (
              <motion.div
                key={title}
                variants={fadeUp}
                className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:bg-white/10 transition-all duration-300"
              >
                <div className={`w-12 h-12 ${bg} rounded-2xl flex items-center justify-center mb-4`}>
                  <Icon size={24} className={color} />
                </div>
                <h3 className="font-display font-bold text-white text-lg mb-2">{title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{text}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Company info */}
          <motion.div
            variants={fadeUp}
            className="border border-white/10 rounded-3xl p-8 text-center"
          >
            <div className="flex flex-wrap justify-center gap-8 mb-6">
              {[
                { icon: Award, label: '個人情報取扱事業者', detail: '認定済み' },
                { icon: Shield, label: 'SSL/TLS', detail: '暗号化通信' },
                { icon: Globe, label: '多言語対応', detail: '6言語' },
              ].map(({ icon: Icon, label, detail }) => (
                <div key={label} className="flex flex-col items-center gap-2">
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                    <Icon size={18} className="text-primary-300" />
                  </div>
                  <p className="text-xs text-gray-400">{label}</p>
                  <p className="text-sm font-semibold text-white">{detail}</p>
                </div>
              ))}
            </div>

            <p className="text-gray-500 text-sm mb-6">
              Belong株式会社 | 法人番号: 1234567890123 | 東京都渋谷区神宮前X-X-X
            </p>

            <Link
              href="/register"
              locale={locale}
              className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-2xl font-semibold hover:bg-primary-600 active:scale-[0.97] transition-all duration-200 shadow-lg shadow-primary/30"
            >
              今すぐ無料で始める
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ---- Mobile CTA Bar ----

function MobileCtaBar() {
  const locale = useLocale();
  const tCommon = useTranslations('common');

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white border-t border-gray-100 shadow-2xl px-4 py-3 safe-area-pb">
      <div className="flex gap-3 max-w-sm mx-auto">
        <Link
          href="/login"
          locale={locale}
          className="flex-1 text-center py-3 border-2 border-primary text-primary rounded-xl text-sm font-semibold hover:bg-primary-50 transition-all active:scale-95"
        >
          {tCommon('login')}
        </Link>
        <Link
          href="/register"
          locale={locale}
          className="flex-1 text-center py-3 bg-primary text-white rounded-xl text-sm font-semibold hover:bg-primary-600 transition-all active:scale-95 shadow-md"
        >
          {tCommon('joinNow')}
        </Link>
      </div>
    </div>
  );
}

// ---- Main Page ----

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main className="pb-20 md:pb-0">
        <HeroSection />
        <FeaturesSection />
        <DiagnosisSection />
        <TestimonialsSection />
        <PricingSection />
        <TrustSection />
      </main>
      <Footer />
      <MobileCtaBar />
    </>
  );
}
