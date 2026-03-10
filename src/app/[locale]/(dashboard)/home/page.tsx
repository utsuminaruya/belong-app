'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Calendar,
  Users,
  MessageCircle,
  ChevronRight,
  MapPin,
  Clock,
  TrendingUp,
} from 'lucide-react';
import { motion } from 'framer-motion';

// ---- Types ----
interface MoodOption {
  emoji: string;
  label: string;
  value: number;
}

interface ActionCard {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
  color: string;
  bg: string;
}

interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: string;
}

interface Community {
  id: string;
  name: string;
  emoji: string;
  members: number;
  newPosts: number;
}

// ---- Mock data ----
const MOODS: MoodOption[] = [
  { emoji: '😊', label: '最高', value: 5 },
  { emoji: '😀', label: 'いい', value: 4 },
  { emoji: '😐', label: '普通', value: 3 },
  { emoji: '😔', label: 'つらい', value: 2 },
  { emoji: '😢', label: '大変', value: 1 },
];

const ACTION_CARDS: ActionCard[] = [
  {
    icon: <Users className="w-6 h-6" />,
    title: 'コミュニティに参加',
    description: '同じ境遇の仲間と繋がろう',
    href: '/community',
    color: 'text-white',
    bg: 'bg-primary',
  },
  {
    icon: <Calendar className="w-6 h-6" />,
    title: 'イベントに参加',
    description: '近くのイベントを見つけよう',
    href: '/events',
    color: 'text-white',
    bg: 'bg-secondary',
  },
  {
    icon: <MessageCircle className="w-6 h-6" />,
    title: 'AIに相談する',
    description: 'いつでも相談できるAI友達',
    href: '/ai-support',
    color: 'text-dark',
    bg: 'bg-accent',
  },
];

const UPCOMING_EVENTS: Event[] = [
  {
    id: '1',
    title: '外国人向け日本語交流会',
    date: '3月8日（土）',
    time: '14:00 - 16:00',
    location: '新宿文化センター',
    category: '交流',
  },
  {
    id: '2',
    title: '在日外国人キャリアセミナー',
    date: '3月12日（水）',
    time: '19:00 - 20:30',
    location: 'オンライン',
    category: 'キャリア',
  },
  {
    id: '3',
    title: 'ベトナム料理パーティー',
    date: '3月15日（土）',
    time: '12:00 - 15:00',
    location: '渋谷区民センター',
    category: '文化',
  },
];

const MY_COMMUNITIES: Community[] = [
  { id: '1', name: 'ベトナム人コミュニティ', emoji: '🇻🇳', members: 550, newPosts: 3 },
  { id: '2', name: '関東外国人ワーカーズ', emoji: '📍', members: 320, newPosts: 1 },
  { id: '3', name: '日本語学習サポート', emoji: '📚', members: 680, newPosts: 7 },
  { id: '4', name: '新来日サポートグループ', emoji: '🆕', members: 190, newPosts: 0 },
];

// ---- Helpers ----
function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'おはようございます';
  if (hour >= 12 && hour < 18) return 'こんにちは';
  return 'こんばんは';
}

function getLonelinessLabel(score: number): string {
  if (score <= 30) return '孤独感が低い';
  if (score <= 60) return '普通';
  return '孤独感が高い';
}

// ---- Circular progress component ----
function CircularProgress({ score }: { score: number }) {
  const pct = Math.min(100, Math.max(0, score));
  // conic-gradient: draw from top (subtract 25%)
  const gradient = `conic-gradient(#2D6A4F ${pct}%, #e5e7eb ${pct}%)`;

  return (
    <div className="relative w-28 h-28 mx-auto">
      <div
        className="w-28 h-28 rounded-full"
        style={{
          background: gradient,
          transform: 'rotate(-90deg)',
        }}
      />
      <div className="absolute inset-2 rounded-full bg-white flex flex-col items-center justify-center">
        <span className="text-2xl font-bold text-primary">{score}</span>
        <span className="text-[10px] text-gray-400 leading-tight text-center">/ 100</span>
      </div>
    </div>
  );
}

// ---- Main component ----
export default function HomePage() {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [lonelinessScore] = useState(42);
  const greeting = getGreeting();

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Grid layout */}
      <div className="lg:grid lg:grid-cols-[1fr_280px] lg:gap-6">
        {/* LEFT / MAIN COLUMN */}
        <div className="space-y-6">
          {/* Greeting */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h1 className="text-2xl font-bold text-dark">
              {greeting}、<span className="text-primary">花子さん</span> 👋
            </h1>
            <p className="text-gray-500 text-sm mt-1">今日も一緒に頑張りましょう！</p>
          </motion.div>

          {/* Mood Check Widget */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5"
          >
            <h2 className="font-semibold text-dark mb-4">今日の気分は？</h2>
            <div className="flex justify-between items-center gap-2">
              {MOODS.map((mood) => (
                <button
                  key={mood.value}
                  onClick={() => setSelectedMood(mood.value)}
                  className={`flex flex-col items-center gap-1.5 flex-1 py-3 rounded-xl transition-all duration-200 ${
                    selectedMood === mood.value
                      ? 'bg-primary/10 ring-2 ring-primary scale-105'
                      : 'hover:bg-gray-50 hover:scale-105'
                  }`}
                >
                  <span className="text-2xl">{mood.emoji}</span>
                  <span className="text-[11px] text-gray-500 font-medium">{mood.label}</span>
                </button>
              ))}
            </div>
            {selectedMood !== null && (
              <p className="text-center text-sm text-primary font-medium mt-3">
                記録しました！今日も無理しないでね 🌱
              </p>
            )}
          </motion.div>

          {/* Loneliness Score & Recommendations row */}
          <div className="grid sm:grid-cols-2 gap-4">
            {/* Loneliness Score */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5"
            >
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-4 h-4 text-primary" />
                <h2 className="font-semibold text-dark text-sm">孤独感スコア</h2>
              </div>
              <CircularProgress score={lonelinessScore} />
              <div className="mt-4 text-center">
                <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                  {getLonelinessLabel(lonelinessScore)}
                </span>
                <p className="text-xs text-gray-400 mt-2">先週より 8pt 改善しました</p>
              </div>
            </motion.div>

            {/* Quick stats */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5"
            >
              <h2 className="font-semibold text-dark text-sm mb-4">今週の活動</h2>
              <div className="space-y-3">
                {[
                  { label: 'コミュニティ投稿', value: '5回', color: 'bg-primary' },
                  { label: 'イベント参加', value: '1回', color: 'bg-secondary' },
                  { label: 'AI相談', value: '3回', color: 'bg-accent' },
                ].map((stat) => (
                  <div key={stat.label} className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">{stat.label}</span>
                    <span className={`text-xs font-bold text-dark px-2 py-0.5 rounded-full ${stat.color}/10`}>
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Today's Recommendations */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.25 }}
          >
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-dark">今日のおすすめ</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {ACTION_CARDS.map((card, i) => (
                <Link key={i} href={card.href}>
                  <div
                    className={`${card.bg} ${card.color} rounded-2xl p-5 hover:opacity-90 active:scale-95 transition-all duration-200 shadow-md cursor-pointer`}
                  >
                    <div className="mb-3">{card.icon}</div>
                    <h3 className="font-bold text-sm mb-1">{card.title}</h3>
                    <p className={`text-xs ${card.color === 'text-white' ? 'opacity-80' : 'text-gray-600'}`}>
                      {card.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Upcoming Events */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-dark">近日のイベント</h2>
              <Link href="/events" className="text-xs text-primary font-medium hover:underline flex items-center gap-1">
                すべて見る <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-3">
              {UPCOMING_EVENTS.map((event) => (
                <div
                  key={event.id}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex gap-4 hover:shadow-md transition-shadow cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-sm text-dark truncate">{event.title}</h3>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {event.date} {event.time}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3 text-gray-400" />
                      <span className="text-xs text-gray-400 truncate">{event.location}</span>
                    </div>
                  </div>
                  <span className="self-start px-2 py-0.5 rounded-full bg-accent/30 text-dark text-[10px] font-medium whitespace-nowrap">
                    {event.category}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* RIGHT SIDEBAR (desktop only) */}
        <div className="hidden lg:block space-y-4 mt-0">
          {/* My Communities */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-dark text-sm">参加中のコミュニティ</h2>
              <Link href="/community" className="text-xs text-primary hover:underline">
                すべて
              </Link>
            </div>
            <div className="space-y-2">
              {MY_COMMUNITIES.map((community) => (
                <Link key={community.id} href={`/community/${community.id}`}>
                  <div className="flex items-center gap-3 py-2 px-2 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer">
                    <span className="text-xl w-8 text-center">{community.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-dark truncate">{community.name}</p>
                      <p className="text-xs text-gray-400">{community.members.toLocaleString()}人</p>
                    </div>
                    {community.newPosts > 0 && (
                      <span className="w-5 h-5 rounded-full bg-secondary text-white text-[10px] font-bold flex items-center justify-center">
                        {community.newPosts}
                      </span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>

          {/* AI Support quick access */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-5 text-white"
          >
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mb-3">
              <span className="text-xl">🤖</span>
            </div>
            <h3 className="font-bold text-sm mb-1">Beronに相談する</h3>
            <p className="text-xs text-white/80 mb-4">
              仕事、生活、言語…なんでも相談できます
            </p>
            <Link href="/ai-support">
              <button className="w-full bg-white text-primary text-sm font-semibold py-2 rounded-xl hover:bg-white/90 transition-colors">
                チャットを始める
              </button>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Mobile: Quick AI Chat FAB */}
      <Link href="/ai-support">
        <button className="lg:hidden fixed bottom-20 right-4 w-14 h-14 bg-primary rounded-full shadow-lg flex items-center justify-center hover:bg-primary/90 transition-all active:scale-95 z-10">
          <MessageCircle className="w-6 h-6 text-white" />
        </button>
      </Link>
    </div>
  );
}
