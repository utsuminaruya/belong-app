'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera,
  Save,
  Check,
  X,
  Bell,
  CreditCard,
  User,
  BarChart2,
  RefreshCw,
  ChevronRight,
  Crown,
  Zap,
  Shield,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';

// ─── Types ────────────────────────────────────────────────────────────────────

type Tab = 'profile' | 'subscription' | 'loneliness' | 'notifications';

// ─── Mock data ────────────────────────────────────────────────────────────────

const SCORE_HISTORY = [
  { date: '12月', score: 72, label: '高い孤独感' },
  { date: '1月', score: 61, label: '中程度' },
  { date: '2月', score: 48, label: '改善中' },
  { date: '3月', score: 34, label: '良好' },
];

const JAPANESE_LEVELS = ['N5（初心者）', 'N4', 'N3', 'N2', 'N1（上級）', 'ネイティブ'];

const NATIONALITIES = [
  { code: 'VN', flag: '🇻🇳', label: 'ベトナム' },
  { code: 'CN', flag: '🇨🇳', label: '中国' },
  { code: 'PH', flag: '🇵🇭', label: 'フィリピン' },
  { code: 'ID', flag: '🇮🇩', label: 'インドネシア' },
  { code: 'MM', flag: '🇲🇲', label: 'ミャンマー' },
  { code: 'KR', flag: '🇰🇷', label: '韓国' },
  { code: 'US', flag: '🇺🇸', label: 'アメリカ' },
  { code: 'BR', flag: '🇧🇷', label: 'ブラジル' },
  { code: 'IN', flag: '🇮🇳', label: 'インド' },
  { code: 'OTHER', flag: '🌍', label: 'その他' },
];

const PREFECTURES = [
  '東京都', '大阪府', '神奈川県', '愛知県', '埼玉県', '千葉県',
  '兵庫県', '福岡県', '北海道', 'その他',
];

const PLAN_DATA = {
  FREE: {
    label: 'FREE',
    price: '¥0',
    color: 'bg-gray-100 text-gray-600',
    icon: null,
    features: [
      { text: 'コミュニティ閲覧', ok: true },
      { text: 'AIチャット（月3回）', ok: true },
      { text: 'イベント参加', ok: true },
      { text: 'キャリアサポート', ok: false },
      { text: 'メンタルケア相談', ok: false },
      { text: '優先サポート', ok: false },
    ],
  },
  BASIC: {
    label: 'BASIC',
    price: '¥3,000',
    color: 'bg-blue-100 text-blue-700',
    icon: <Zap size={14} />,
    features: [
      { text: 'コミュニティ閲覧・投稿', ok: true },
      { text: 'AIチャット（無制限）', ok: true },
      { text: 'イベント参加（優先）', ok: true },
      { text: 'キャリアサポート（基本）', ok: true },
      { text: 'メンタルケア相談', ok: false },
      { text: '優先サポート', ok: false },
    ],
  },
  STANDARD: {
    label: 'STANDARD',
    price: '¥4,000',
    color: 'bg-primary/10 text-primary',
    icon: <Shield size={14} />,
    features: [
      { text: 'コミュニティ閲覧・投稿', ok: true },
      { text: 'AIチャット（無制限）', ok: true },
      { text: 'イベント参加（優先）', ok: true },
      { text: 'キャリアサポート（フル）', ok: true },
      { text: 'メンタルケア相談（月2回）', ok: true },
      { text: '優先サポート', ok: false },
    ],
  },
  PREMIUM: {
    label: 'PREMIUM',
    price: '¥5,000',
    color: 'bg-yellow-100 text-yellow-700',
    icon: <Crown size={14} />,
    features: [
      { text: 'コミュニティ閲覧・投稿', ok: true },
      { text: 'AIチャット（無制限）', ok: true },
      { text: 'イベント参加（VIP優先）', ok: true },
      { text: 'キャリアサポート（フル）', ok: true },
      { text: 'メンタルケア相談（無制限）', ok: true },
      { text: '優先サポート24/7', ok: true },
    ],
  },
};

// ─── Toggle Switch ────────────────────────────────────────────────────────────

function Toggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex items-center h-6 w-11 rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${
        checked ? 'bg-primary' : 'bg-gray-200'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200 ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );
}

// ─── Score Circle ─────────────────────────────────────────────────────────────

function ScoreCircle({ score }: { score: number }) {
  const r = 54;
  const circ = 2 * Math.PI * r;
  const progress = ((100 - score) / 100) * circ;

  const getColor = (s: number) => {
    if (s <= 30) return '#2D6A4F';
    if (s <= 50) return '#FFD166';
    if (s <= 70) return '#F4845F';
    return '#E63946';
  };

  const getLabel = (s: number) => {
    if (s <= 30) return '良好';
    if (s <= 50) return '普通';
    if (s <= 70) return '注意';
    return '要ケア';
  };

  return (
    <div className="relative inline-flex items-center justify-center w-36 h-36">
      <svg width="144" height="144" viewBox="0 0 144 144">
        <circle
          cx="72" cy="72" r={r}
          fill="none"
          stroke="#f3f4f6"
          strokeWidth="12"
        />
        <circle
          cx="72" cy="72" r={r}
          fill="none"
          stroke={getColor(score)}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={progress}
          transform="rotate(-90 72 72)"
          style={{ transition: 'stroke-dashoffset 1s ease-out' }}
        />
      </svg>
      <div className="absolute text-center">
        <p className="text-3xl font-display font-bold text-dark">{score}</p>
        <p className="text-xs font-medium" style={{ color: getColor(score) }}>
          {getLabel(score)}
        </p>
      </div>
    </div>
  );
}

// ─── Custom tooltip for recharts ──────────────────────────────────────────────

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white rounded-xl shadow-lg px-3 py-2 text-xs border border-gray-100">
        <p className="font-semibold text-dark">{label}</p>
        <p className="text-primary">スコア: {payload[0].value}</p>
      </div>
    );
  }
  return null;
};

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<Tab>('profile');
  const [saved, setSaved] = useState(false);

  // Profile state
  const [name, setName] = useState('田中 花子');
  const [nationality, setNationality] = useState('VN');
  const [nativeLang, setNativeLang] = useState('ベトナム語');
  const [prefecture, setPrefecture] = useState('東京都');
  const [occupation, setOccupation] = useState('介護スタッフ');
  const [bio, setBio] = useState(
    '来日5年目です。日本語N2を持っています。コミュニティで新しい友達を作りたいです。趣味は料理と写真撮影です。'
  );
  const [jpLevel, setJpLevel] = useState('N2');
  const [lineId, setLineId] = useState('');
  const [fbUrl, setFbUrl] = useState('');

  // Subscription state
  const currentPlan = 'STANDARD' as keyof typeof PLAN_DATA;

  // Notifications
  const [notifications, setNotifications] = useState({
    communityMessages: true,
    eventReminders: true,
    aiSupport: false,
    emailNews: true,
  });

  const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
    { key: 'profile', label: 'プロフィール', icon: <User size={16} /> },
    { key: 'subscription', label: 'サブスクリプション', icon: <CreditCard size={16} /> },
    { key: 'loneliness', label: '孤独度スコア', icon: <BarChart2 size={16} /> },
    { key: 'notifications', label: '通知設定', icon: <Bell size={16} /> },
  ];

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const currentNat = NATIONALITIES.find((n) => n.code === nationality);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold text-dark">マイページ</h1>
        <p className="text-gray-500 mt-1 text-sm">プロフィールと設定を管理</p>
      </div>

      {/* Tab bar */}
      <div className="bg-white rounded-2xl shadow-sm p-1.5 flex gap-1 mb-6 overflow-x-auto">
        {tabs.map(({ key, label, icon }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 whitespace-nowrap flex-shrink-0 ${
              activeTab === key
                ? 'bg-primary text-white shadow-sm'
                : 'text-gray-500 hover:bg-gray-50 hover:text-dark'
            }`}
          >
            {icon}
            {label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {/* ─── Tab: Profile ─────────────────────────────────────────────── */}
        {activeTab === 'profile' && (
          <motion.div
            key="profile"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            {/* Avatar section */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex items-center gap-6">
                <div className="relative flex-shrink-0">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-secondary to-accent flex items-center justify-center text-white text-2xl font-bold shadow-md">
                    田
                  </div>
                  <button className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center shadow-md hover:bg-green-800 transition-colors">
                    <Camera size={13} />
                  </button>
                </div>
                <div>
                  <h2 className="font-semibold text-lg text-dark">{name}</h2>
                  <p className="text-sm text-gray-500 flex items-center gap-1.5 mt-0.5">
                    {currentNat?.flag} {currentNat?.label} / {prefecture}
                  </p>
                  <span className="mt-2 inline-block text-xs bg-primary/10 text-primary px-2.5 py-1 rounded-full font-medium">
                    日本語 {jpLevel}
                  </span>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="bg-white rounded-2xl shadow-sm p-6 space-y-5">
              <h3 className="font-semibold text-dark border-b border-gray-100 pb-3">基本情報</h3>

              {/* Name */}
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">
                  名前 <span className="text-red-400">*</span>
                </label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>

              {/* Nationality + Language row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1.5">
                    国籍
                  </label>
                  <select
                    value={nationality}
                    onChange={(e) => setNationality(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all bg-white"
                  >
                    {NATIONALITIES.map((n) => (
                      <option key={n.code} value={n.code}>
                        {n.flag} {n.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1.5">
                    母国語
                  </label>
                  <input
                    value={nativeLang}
                    onChange={(e) => setNativeLang(e.target.value)}
                    placeholder="例：ベトナム語"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>
              </div>

              {/* Prefecture + Occupation row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1.5">
                    都道府県
                  </label>
                  <select
                    value={prefecture}
                    onChange={(e) => setPrefecture(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all bg-white"
                  >
                    {PREFECTURES.map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1.5">
                    職業
                  </label>
                  <input
                    value={occupation}
                    onChange={(e) => setOccupation(e.target.value)}
                    placeholder="例：介護スタッフ、エンジニア"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  />
                </div>
              </div>

              {/* Bio */}
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">
                  自己紹介
                </label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={4}
                  placeholder="自分のことを少し教えてください..."
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                />
                <p className="text-xs text-gray-400 mt-1 text-right">{bio.length}/200</p>
              </div>

              {/* Japanese level */}
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-2">
                  日本語レベル
                </label>
                <div className="flex flex-wrap gap-2">
                  {JAPANESE_LEVELS.map((level) => (
                    <button
                      key={level}
                      onClick={() => setJpLevel(level.split('（')[0])}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                        jpLevel === level.split('（')[0] || jpLevel === level
                          ? 'bg-primary text-white shadow-sm'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* SNS */}
            <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
              <h3 className="font-semibold text-dark border-b border-gray-100 pb-3">SNS連携</h3>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">
                  LINE ID
                </label>
                <input
                  value={lineId}
                  onChange={(e) => setLineId(e.target.value)}
                  placeholder="例：hanako_tanaka"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">
                  Facebook プロフィールURL
                </label>
                <input
                  value={fbUrl}
                  onChange={(e) => setFbUrl(e.target.value)}
                  placeholder="https://facebook.com/yourprofile"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
            </div>

            {/* Save button */}
            <div className="flex justify-end">
              <button
                onClick={handleSave}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 active:scale-95 ${
                  saved
                    ? 'bg-green-500 text-white shadow-md'
                    : 'bg-primary text-white hover:bg-green-800 shadow-md hover:shadow-lg'
                }`}
              >
                {saved ? <Check size={16} /> : <Save size={16} />}
                {saved ? '保存しました' : '変更を保存'}
              </button>
            </div>
          </motion.div>
        )}

        {/* ─── Tab: Subscription ───────────────────────────────────────── */}
        {activeTab === 'subscription' && (
          <motion.div
            key="subscription"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            {/* Current plan */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div>
                  <p className="text-xs text-gray-400 font-medium mb-1">現在のプラン</p>
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-bold ${PLAN_DATA[currentPlan].color}`}
                    >
                      {PLAN_DATA[currentPlan].icon}
                      {PLAN_DATA[currentPlan].label}
                    </span>
                    <span className="text-xl font-display font-bold text-dark">
                      {PLAN_DATA[currentPlan].price}
                      <span className="text-sm text-gray-400 font-normal">/月</span>
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400">次回請求日</p>
                  <p className="text-sm font-semibold text-dark mt-0.5">2025年4月1日</p>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-xs font-medium text-gray-500 mb-3">プラン特典</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {PLAN_DATA[currentPlan].features.map(({ text, ok }) => (
                    <li key={text} className="flex items-center gap-2 text-sm">
                      {ok ? (
                        <Check size={14} className="text-green-500 flex-shrink-0" />
                      ) : (
                        <X size={14} className="text-gray-300 flex-shrink-0" />
                      )}
                      <span className={ok ? 'text-dark' : 'text-gray-400'}>{text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Plan cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {(Object.keys(PLAN_DATA) as (keyof typeof PLAN_DATA)[]).map((planKey) => {
                const plan = PLAN_DATA[planKey];
                const isCurrent = planKey === currentPlan;
                const isUpgrade =
                  ['FREE', 'BASIC', 'STANDARD', 'PREMIUM'].indexOf(planKey) >
                  ['FREE', 'BASIC', 'STANDARD', 'PREMIUM'].indexOf(currentPlan);

                return (
                  <div
                    key={planKey}
                    className={`relative rounded-2xl border-2 p-4 flex flex-col gap-3 transition-all duration-200 ${
                      isCurrent
                        ? 'border-primary shadow-md bg-primary/5'
                        : 'border-gray-100 bg-white hover:border-gray-200 hover:shadow-sm'
                    }`}
                  >
                    {isCurrent && (
                      <div className="absolute -top-2.5 left-1/2 -translate-x-1/2">
                        <span className="bg-primary text-white text-xs font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap">
                          現在のプラン
                        </span>
                      </div>
                    )}
                    <div>
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full ${plan.color}`}
                      >
                        {plan.icon}
                        {plan.label}
                      </span>
                    </div>
                    <p className="font-display font-bold text-xl text-dark leading-none">
                      {plan.price}
                      <span className="text-xs text-gray-400 font-normal">/月</span>
                    </p>
                    <ul className="space-y-1 flex-1">
                      {plan.features.slice(0, 3).map(({ text, ok }) => (
                        <li key={text} className="flex items-start gap-1.5 text-xs">
                          {ok ? (
                            <Check size={11} className="text-green-500 mt-0.5 flex-shrink-0" />
                          ) : (
                            <X size={11} className="text-gray-300 mt-0.5 flex-shrink-0" />
                          )}
                          <span className={ok ? 'text-gray-700' : 'text-gray-400'}>
                            {text}
                          </span>
                        </li>
                      ))}
                    </ul>
                    {!isCurrent && (
                      <button className="w-full py-1.5 rounded-lg text-xs font-medium transition-all duration-200 bg-primary text-white hover:bg-green-800 active:scale-95">
                        {isUpgrade ? 'アップグレード' : 'ダウングレード'}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Cancel */}
            <div className="text-center">
              <button className="text-sm text-gray-400 hover:text-red-500 transition-colors underline underline-offset-2">
                サブスクリプションを解約する
              </button>
            </div>

            {/* Billing history link */}
            <div className="bg-white rounded-2xl shadow-sm p-4 flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <CreditCard size={18} className="text-primary" />
                <span className="text-sm font-medium text-dark">お支払い履歴</span>
              </div>
              <ChevronRight size={16} className="text-gray-400" />
            </div>
          </motion.div>
        )}

        {/* ─── Tab: Loneliness Score ────────────────────────────────────── */}
        {activeTab === 'loneliness' && (
          <motion.div
            key="loneliness"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            {/* Current score */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="font-semibold text-dark mb-6">現在の孤独度スコア</h2>
              <div className="flex flex-col sm:flex-row items-center gap-8">
                <ScoreCircle score={SCORE_HISTORY[SCORE_HISTORY.length - 1].score} />
                <div className="flex-1 space-y-3">
                  <div className="bg-green-50 rounded-xl p-4">
                    <p className="text-xs font-medium text-green-600 mb-1">状態</p>
                    <p className="text-lg font-semibold text-green-700">
                      良好な状態です
                    </p>
                    <p className="text-sm text-green-600 mt-1">
                      先月と比べてスコアが改善しています。コミュニティ活動を続けましょう！
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-gray-50 rounded-xl p-3 text-center">
                      <p className="text-xs text-gray-400">前回比</p>
                      <p className="text-lg font-bold text-green-500 mt-0.5">-14pt</p>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-3 text-center">
                      <p className="text-xs text-gray-400">初回比</p>
                      <p className="text-lg font-bold text-green-500 mt-0.5">-38pt</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Chart */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="font-semibold text-dark mb-6">スコア推移</h2>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart
                  data={SCORE_HISTORY}
                  margin={{ top: 5, right: 16, left: -20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 12, fill: '#9ca3af' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[0, 100]}
                    tick={{ fontSize: 11, fill: '#9ca3af' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <ReferenceLine y={50} stroke="#FFD166" strokeDasharray="4 4" />
                  <Line
                    type="monotone"
                    dataKey="score"
                    stroke="#2D6A4F"
                    strokeWidth={3}
                    dot={{ r: 5, fill: '#2D6A4F', strokeWidth: 2, stroke: '#fff' }}
                    activeDot={{ r: 7, fill: '#2D6A4F' }}
                  />
                </LineChart>
              </ResponsiveContainer>
              <p className="text-xs text-gray-400 text-center mt-2">
                黄色の点線：中間ライン（50点）
              </p>
            </div>

            {/* History */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="font-semibold text-dark mb-4">測定履歴</h2>
              <div className="space-y-3">
                {[...SCORE_HISTORY].reverse().map((entry, i) => (
                  <div
                    key={entry.date}
                    className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl"
                  >
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-bold text-primary">{entry.score}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-dark">{entry.date}の測定</p>
                      <p className="text-xs text-gray-400 mt-0.5">{entry.label}</p>
                    </div>
                    {i === 0 && (
                      <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">
                        最新
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Re-measure button */}
            <div className="text-center">
              <button className="inline-flex items-center gap-2 bg-secondary text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-orange-500 shadow-md hover:shadow-lg transition-all active:scale-95">
                <RefreshCw size={16} />
                もう一度測定する
              </button>
              <p className="text-xs text-gray-400 mt-2">
                測定は月1回受けることをおすすめします
              </p>
            </div>
          </motion.div>
        )}

        {/* ─── Tab: Notifications ──────────────────────────────────────── */}
        {activeTab === 'notifications' && (
          <motion.div
            key="notifications"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="font-semibold text-dark mb-1">通知設定</h2>
              <p className="text-sm text-gray-400 mb-6">
                受け取る通知の種類を選択してください
              </p>

              <div className="space-y-0 divide-y divide-gray-50">
                {[
                  {
                    key: 'communityMessages' as const,
                    label: 'コミュニティメッセージ',
                    desc: 'コミュニティに新しいメッセージが届いた時',
                    icon: '💬',
                  },
                  {
                    key: 'eventReminders' as const,
                    label: 'イベントリマインダー',
                    desc: '参加予定イベントの前日・当日に通知',
                    icon: '📅',
                  },
                  {
                    key: 'aiSupport' as const,
                    label: 'AIサポート',
                    desc: 'AIからの返答・提案が届いた時',
                    icon: '🤖',
                  },
                  {
                    key: 'emailNews' as const,
                    label: 'メールニュース',
                    desc: '週1回のBelongニュースレター',
                    icon: '📧',
                  },
                ].map(({ key, label, desc, icon }) => (
                  <div
                    key={key}
                    className="flex items-center gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <div className="text-2xl flex-shrink-0">{icon}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-dark">{label}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{desc}</p>
                    </div>
                    <Toggle
                      checked={notifications[key]}
                      onChange={(v) =>
                        setNotifications((prev) => ({ ...prev, [key]: v }))
                      }
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-primary/5 rounded-2xl p-4">
              <p className="text-xs text-primary/80 leading-relaxed">
                通知の受信にはブラウザの通知許可が必要です。
                設定は即時反映されます。
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
