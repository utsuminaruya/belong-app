'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  MapPin,
  Users,
  Clock,
  Search,
  Filter,
  CheckCircle2,
  Globe,
  Wifi,
  Building2,
} from 'lucide-react';

// ─── Types ───────────────────────────────────────────────────────────────────

type EventType =
  | 'all'
  | 'meetup'
  | 'workshop'
  | 'career'
  | 'cultural'
  | 'nihongo'
  | 'mental';

type EventFormat = 'all' | 'online' | 'inperson' | 'hybrid';

interface MockEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  format: 'online' | 'inperson' | 'hybrid';
  type: Exclude<EventType, 'all'>;
  location: string;
  fee: string;
  current: number;
  max: number;
  gradientFrom: string;
  gradientTo: string;
  languages: string[];
  description: string;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────

const MOCK_EVENTS: MockEvent[] = [
  {
    id: '1',
    title: '外国人交流パーティー in 渋谷',
    date: '3月15日（土）',
    time: '14:00〜17:00',
    format: 'inperson',
    type: 'meetup',
    location: '渋谷区文化センター',
    fee: '無料',
    current: 45,
    max: 60,
    gradientFrom: '#2D6A4F',
    gradientTo: '#52B788',
    languages: ['日本語', 'English'],
    description: '多国籍の仲間と気軽に交流できるパーティーです。',
  },
  {
    id: '2',
    title: '仕事の相談会（ベトナム語対応）',
    date: '3月20日（木）',
    time: '19:00〜21:00',
    format: 'online',
    type: 'workshop',
    location: 'Zoom',
    fee: '無料',
    current: 28,
    max: 50,
    gradientFrom: '#F4845F',
    gradientTo: '#F4A261',
    languages: ['ベトナム語', '日本語'],
    description: '就職・転職に関する悩みをベトナム語でご相談いただけます。',
  },
  {
    id: '3',
    title: '外国人のためのキャリアフェア',
    date: '3月25日（火）',
    time: '10:00〜17:00',
    format: 'hybrid',
    type: 'career',
    location: '東京国際フォーラム / Zoom',
    fee: '無料',
    current: 120,
    max: 200,
    gradientFrom: '#1B1B1B',
    gradientTo: '#4A4A4A',
    languages: ['多言語対応'],
    description: '外国人歓迎の企業が集まるキャリアフェア。',
  },
  {
    id: '4',
    title: '日本語練習会',
    date: '3月18日（火）',
    time: '20:00〜21:30',
    format: 'online',
    type: 'nihongo',
    location: 'Google Meet',
    fee: '無料',
    current: 35,
    max: 40,
    gradientFrom: '#FFD166',
    gradientTo: '#F4845F',
    languages: ['日本語', 'English', '中文'],
    description: '日本語を楽しく練習しましょう！初心者歓迎。',
  },
  {
    id: '5',
    title: '多文化料理交流会',
    date: '3月22日（土）',
    time: '12:00〜15:00',
    format: 'inperson',
    type: 'cultural',
    location: '新宿区民センター',
    fee: '¥500',
    current: 18,
    max: 30,
    gradientFrom: '#E63946',
    gradientTo: '#F4845F',
    languages: ['日本語', 'ベトナム語', 'その他'],
    description: '各国の料理を持ち寄って一緒に楽しみましょう。',
  },
  {
    id: '6',
    title: 'メンタルヘルス相談会（要予約）',
    date: '3月28日（金）',
    time: '18:00〜20:00',
    format: 'online',
    type: 'mental',
    location: 'Zoom（個別リンク送付）',
    fee: '無料',
    current: 8,
    max: 20,
    gradientFrom: '#6B48FF',
    gradientTo: '#9B8BFF',
    languages: ['日本語', 'ベトナム語', 'English'],
    description: '専門カウンセラーによる外国人向けメンタルヘルスサポート。',
  },
];

// ─── Label helpers ────────────────────────────────────────────────────────────

const TYPE_LABELS: Record<Exclude<EventType, 'all'>, string> = {
  meetup: '交流会',
  workshop: 'ワークショップ',
  career: 'キャリア',
  cultural: '文化',
  nihongo: '日本語',
  mental: 'メンタルケア',
};

const TYPE_COLORS: Record<Exclude<EventType, 'all'>, string> = {
  meetup: 'bg-emerald-100 text-emerald-700',
  workshop: 'bg-orange-100 text-orange-700',
  career: 'bg-gray-100 text-gray-700',
  cultural: 'bg-red-100 text-red-700',
  nihongo: 'bg-yellow-100 text-yellow-700',
  mental: 'bg-purple-100 text-purple-700',
};

const FORMAT_ICONS: Record<string, React.ReactNode> = {
  online: <Wifi size={12} />,
  inperson: <Building2 size={12} />,
  hybrid: <Globe size={12} />,
};

const FORMAT_LABELS: Record<string, string> = {
  online: 'オンライン',
  inperson: '対面',
  hybrid: 'ハイブリッド',
};

const FORMAT_COLORS: Record<string, string> = {
  online: 'bg-blue-100 text-blue-700',
  inperson: 'bg-green-100 text-green-700',
  hybrid: 'bg-violet-100 text-violet-700',
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function EventCard({
  event,
  registered,
  onToggle,
}: {
  event: MockEvent;
  registered: boolean;
  onToggle: (id: string) => void;
}) {
  const pct = Math.round((event.current / event.max) * 100);
  const almostFull = pct >= 80;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      whileHover={{ y: -4, boxShadow: '0 12px 24px rgba(45,106,79,0.12)' }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col"
    >
      {/* Image placeholder */}
      <div
        className="h-36 relative flex-shrink-0"
        style={{
          background: `linear-gradient(135deg, ${event.gradientFrom}, ${event.gradientTo})`,
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center opacity-20">
          <Calendar size={64} className="text-white" />
        </div>
        <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${TYPE_COLORS[event.type]}`}
          >
            {TYPE_LABELS[event.type]}
          </span>
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${FORMAT_COLORS[event.format]}`}
          >
            {FORMAT_ICONS[event.format]}
            {FORMAT_LABELS[event.format]}
          </span>
        </div>
        {event.fee !== '無料' && (
          <div className="absolute top-3 right-3 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-0.5 rounded-full">
            {event.fee}
          </div>
        )}
        {event.fee === '無料' && (
          <div className="absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
            無料
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1 gap-3">
        <h3 className="font-semibold text-dark text-sm leading-snug line-clamp-2">
          {event.title}
        </h3>

        <div className="space-y-1.5 text-xs text-gray-500">
          <div className="flex items-center gap-1.5">
            <Calendar size={12} className="text-primary flex-shrink-0" />
            <span>{event.date}</span>
            <Clock size={12} className="text-primary flex-shrink-0 ml-1" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin size={12} className="text-primary flex-shrink-0" />
            <span className="truncate">{event.location}</span>
          </div>
        </div>

        {/* Attendee progress */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1 text-gray-500">
              <Users size={11} />
              {event.current}/{event.max}名
            </span>
            {almostFull && (
              <span className="text-orange-500 font-medium">残りわずか</span>
            )}
          </div>
          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                almostFull ? 'bg-orange-400' : 'bg-primary'
              }`}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* Languages */}
        <div className="flex gap-1 flex-wrap">
          {event.languages.map((lang) => (
            <span
              key={lang}
              className="text-xs bg-gray-50 text-gray-500 px-2 py-0.5 rounded-full border border-gray-100"
            >
              {lang}
            </span>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-auto pt-1">
          <button
            onClick={() => onToggle(event.id)}
            className={`w-full py-2 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-1.5 ${
              registered
                ? 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                : 'bg-primary text-white hover:bg-green-800 shadow-sm hover:shadow-md active:scale-95'
            }`}
          >
            {registered ? (
              <>
                <CheckCircle2 size={15} className="text-green-500" />
                参加済み
              </>
            ) : (
              '参加する'
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function EventsPage() {
  const [typeFilter, setTypeFilter] = useState<EventType>('all');
  const [formatFilter, setFormatFilter] = useState<EventFormat>('all');
  const [dateFilter, setDateFilter] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [registered, setRegistered] = useState<Set<string>>(new Set());

  const typeFilters: { key: EventType; label: string }[] = [
    { key: 'all', label: 'すべて' },
    { key: 'meetup', label: '交流会' },
    { key: 'workshop', label: 'ワークショップ' },
    { key: 'career', label: 'キャリア' },
    { key: 'cultural', label: '文化' },
    { key: 'nihongo', label: '日本語' },
    { key: 'mental', label: 'メンタルケア' },
  ];

  const formatFilters: { key: EventFormat; label: string; icon: React.ReactNode }[] = [
    { key: 'all', label: 'すべて', icon: null },
    { key: 'online', label: 'オンライン', icon: <Wifi size={13} /> },
    { key: 'inperson', label: '対面', icon: <Building2 size={13} /> },
    { key: 'hybrid', label: 'ハイブリッド', icon: <Globe size={13} /> },
  ];

  const filtered = MOCK_EVENTS.filter((e) => {
    if (typeFilter !== 'all' && e.type !== typeFilter) return false;
    if (formatFilter !== 'all' && e.format !== formatFilter) return false;
    if (
      searchQuery &&
      !e.title.includes(searchQuery) &&
      !e.description.includes(searchQuery)
    )
      return false;
    return true;
  });

  const toggleRegistered = (id: string) => {
    setRegistered((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-dark">
              イベント
            </h1>
            <p className="text-gray-500 mt-1 text-sm">
              外国人向けイベントを見つけて参加しよう
            </p>
          </div>
          <button className="inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl font-medium text-sm hover:bg-green-800 shadow-md hover:shadow-lg transition-all duration-200 active:scale-95">
            <Search size={16} />
            イベントを探す
          </button>
        </div>
      </div>

      {/* Search + Filters */}
      <div className="bg-white rounded-2xl shadow-sm p-4 mb-6 space-y-4">
        {/* Search bar */}
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="イベント名、キーワードで検索..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>

        {/* Type filter */}
        <div className="flex gap-2 flex-wrap">
          {typeFilters.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setTypeFilter(key)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 whitespace-nowrap ${
                typeFilter === key
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Format + Date filters */}
        <div className="flex gap-3 flex-wrap items-center">
          <div className="flex items-center gap-1.5">
            <Filter size={14} className="text-gray-400" />
            <span className="text-xs text-gray-500 font-medium">形式：</span>
          </div>
          {formatFilters.map(({ key, label, icon }) => (
            <button
              key={key}
              onClick={() => setFormatFilter(key)}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                formatFilter === key
                  ? 'bg-secondary text-white shadow-sm'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {icon}
              {label}
            </button>
          ))}

          <div className="ml-auto flex items-center gap-2">
            <Calendar size={14} className="text-gray-400" />
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:border-primary transition-all"
            />
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-gray-500">
          <span className="font-semibold text-dark">{filtered.length}</span> 件のイベント
        </p>
        {registered.size > 0 && (
          <span className="text-xs bg-green-50 text-green-700 px-3 py-1 rounded-full font-medium border border-green-100">
            <CheckCircle2 size={11} className="inline mr-1" />
            {registered.size}件参加予定
          </span>
        )}
      </div>

      {/* Event Grid */}
      <AnimatePresence mode="popLayout">
        {filtered.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filtered.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                registered={registered.has(event.id)}
                onToggle={toggleRegistered}
              />
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16 text-gray-400"
          >
            <Calendar size={48} className="mx-auto mb-4 opacity-30" />
            <p className="text-lg font-medium">該当するイベントが見つかりません</p>
            <p className="text-sm mt-1">フィルターを変更してお試しください</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
