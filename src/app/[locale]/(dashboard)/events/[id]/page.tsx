'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  MapPin,
  Users,
  Clock,
  Globe,
  Wifi,
  Building2,
  ChevronLeft,
  Share2,
  Heart,
  CheckCircle2,
  X,
  User,
  Star,
  ArrowRight,
} from 'lucide-react';

// ─── Mock detail data ─────────────────────────────────────────────────────────

const EVENT_DETAIL = {
  id: '1',
  title: '外国人交流パーティー in 渋谷',
  subtitle: '国籍・言語を超えて、新しい仲間と出会おう',
  date: '2025年3月15日（土）',
  time: '14:00〜17:00（開場13:45）',
  format: 'inperson' as const,
  type: 'meetup' as const,
  location: '渋谷区文化センター 3F ホール',
  locationDetail: '東京都渋谷区神南1-19-8（渋谷駅より徒歩5分）',
  fee: '無料',
  current: 45,
  max: 60,
  gradientFrom: '#2D6A4F',
  gradientTo: '#52B788',
  languages: ['日本語', 'English', 'ベトナム語', '中文'],
  organizer: {
    name: 'Belong コミュニティチーム',
    avatar: null,
    role: '主催者',
    bio: '在日外国人の孤独解消と社会統合を目的として、月1回の交流イベントを開催しています。',
  },
  speakers: [
    {
      name: 'グエン・ティ・フオン',
      role: 'ベトナム語コーディネーター',
      bio: '来日10年。日本語N1取得。外国人の就職・生活相談を専門とする。',
      avatar: null,
      nationality: '🇻🇳',
    },
    {
      name: '田中 美咲',
      role: '国際交流促進士',
      bio: '多文化共生コーディネーターとして活動。東京外国語大学修了。',
      avatar: null,
      nationality: '🇯🇵',
    },
  ],
  description: [
    '東京・渋谷で在日外国人と日本人が気軽に交流できるパーティーです。国籍・年齢・日本語レベルを問わず、誰でも参加できます。英語・ベトナム語・中国語の通訳スタッフも常駐していますので、日本語が不安な方もご安心ください。',
    '当日はテーブルゲームや簡単な自己紹介タイム、フリートーク、軽食（お菓子・ドリンク提供）を予定しています。新しい友達を作りたい方、日本での生活について話したい方、ぜひお気軽にご参加ください。',
    'はじめての方でもスタッフが丁寧にサポートします。一人での参加も大歓迎です！',
  ],
  highlights: [
    '多言語スタッフ常駐（日・英・越・中）',
    '軽食・ドリンク無料提供',
    'テーブルゲーム＆交流ゲーム',
    'SNS交換タイムあり',
  ],
  relatedEvents: [
    {
      id: '4',
      title: '日本語練習会',
      date: '3月18日（火）',
      format: 'online',
      type: 'nihongo',
      fee: '無料',
      gradientFrom: '#FFD166',
      gradientTo: '#F4845F',
    },
    {
      id: '5',
      title: '多文化料理交流会',
      date: '3月22日（土）',
      format: 'inperson',
      type: 'cultural',
      fee: '¥500',
      gradientFrom: '#E63946',
      gradientTo: '#F4845F',
    },
    {
      id: '3',
      title: '外国人のためのキャリアフェア',
      date: '3月25日（火）',
      format: 'hybrid',
      type: 'career',
      fee: '無料',
      gradientFrom: '#1B1B1B',
      gradientTo: '#4A4A4A',
    },
  ],
};

const FORMAT_ICONS: Record<string, React.ReactNode> = {
  online: <Wifi size={14} />,
  inperson: <Building2 size={14} />,
  hybrid: <Globe size={14} />,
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
const TYPE_COLORS: Record<string, string> = {
  meetup: 'bg-emerald-100 text-emerald-700',
  workshop: 'bg-orange-100 text-orange-700',
  career: 'bg-gray-100 text-gray-700',
  cultural: 'bg-red-100 text-red-700',
  nihongo: 'bg-yellow-100 text-yellow-700',
  mental: 'bg-purple-100 text-purple-700',
};
const TYPE_LABELS: Record<string, string> = {
  meetup: '交流会',
  workshop: 'ワークショップ',
  career: 'キャリア',
  cultural: '文化',
  nihongo: '日本語',
  mental: 'メンタルケア',
};

// ─── Confirmation Modal ───────────────────────────────────────────────────────

function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  event,
}: {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  event: typeof EVENT_DETAIL;
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            className="absolute inset-0 bg-dark/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="relative bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-dark">参加確認</h2>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-gray-400 hover:text-dark hover:bg-gray-100 transition-colors"
              >
                <X size={18} />
              </button>
            </div>
            <div className="px-6 py-5 space-y-4">
              <div
                className="h-20 rounded-xl flex items-center justify-center"
                style={{
                  background: `linear-gradient(135deg, ${event.gradientFrom}, ${event.gradientTo})`,
                }}
              >
                <Calendar size={32} className="text-white/70" />
              </div>
              <div>
                <h3 className="font-semibold text-dark">{event.title}</h3>
                <p className="text-sm text-gray-500 mt-1">
                  {event.date} / {event.time}
                </p>
                <p className="text-sm text-gray-500">{event.location}</p>
              </div>
              <div className="bg-primary/5 rounded-xl p-3 space-y-1">
                <p className="text-xs text-gray-500">参加費</p>
                <p className="font-semibold text-primary text-lg">{event.fee}</p>
              </div>
              <p className="text-sm text-gray-500">
                参加登録すると、イベント前日にリマインダーメールをお送りします。
              </p>
            </div>
            <div className="px-6 py-4 border-t border-gray-100 flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 py-2.5 rounded-xl border-2 border-gray-200 text-gray-600 text-sm font-medium hover:bg-gray-50 transition-all"
              >
                キャンセル
              </button>
              <button
                onClick={onConfirm}
                className="flex-1 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-green-800 shadow-md transition-all active:scale-95"
              >
                参加する
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function EventDetailPage() {
  const event = EVENT_DETAIL;
  const [isRegistered, setIsRegistered] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [liked, setLiked] = useState(false);

  const pct = Math.round((event.current / event.max) * 100);

  const handleRegister = () => {
    setShowModal(false);
    setIsRegistered(true);
  };

  const handleCancel = () => {
    setIsRegistered(false);
  };

  return (
    <>
      <ConfirmModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={handleRegister}
        event={event}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back */}
        <Link
          href="../events"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-primary transition-colors mb-6 group"
        >
          <ChevronLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
          イベント一覧に戻る
        </Link>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left / Main content */}
          <div className="flex-1 min-w-0 space-y-6">
            {/* Banner */}
            <div
              className="w-full h-56 sm:h-72 rounded-2xl flex items-center justify-center relative overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${event.gradientFrom}, ${event.gradientTo})`,
              }}
            >
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-8 left-8 w-32 h-32 bg-white rounded-full" />
                <div className="absolute bottom-4 right-12 w-24 h-24 bg-white rounded-full" />
              </div>
              <div className="relative text-center text-white">
                <Calendar size={56} className="mx-auto mb-3 opacity-80" />
                <p className="text-lg font-semibold opacity-90">{event.date}</p>
              </div>
              <div className="absolute top-4 right-4 flex gap-2">
                <button
                  onClick={() => setLiked((p) => !p)}
                  className="p-2 bg-white/20 backdrop-blur-sm rounded-xl text-white hover:bg-white/30 transition-all"
                >
                  <Heart
                    size={18}
                    className={liked ? 'fill-red-400 text-red-400' : ''}
                  />
                </button>
                <button className="p-2 bg-white/20 backdrop-blur-sm rounded-xl text-white hover:bg-white/30 transition-all">
                  <Share2 size={18} />
                </button>
              </div>
            </div>

            {/* Title & badges */}
            <div>
              <div className="flex gap-2 flex-wrap mb-3">
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${TYPE_COLORS[event.type]}`}
                >
                  {TYPE_LABELS[event.type]}
                </span>
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${FORMAT_COLORS[event.format]}`}
                >
                  {FORMAT_ICONS[event.format]}
                  {FORMAT_LABELS[event.format]}
                </span>
                {event.fee === '無料' ? (
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                    無料
                  </span>
                ) : (
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-700">
                    {event.fee}
                  </span>
                )}
              </div>
              <h1 className="text-2xl sm:text-3xl font-display font-bold text-dark leading-snug">
                {event.title}
              </h1>
              <p className="text-gray-500 mt-2">{event.subtitle}</p>
            </div>

            {/* Info grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                {
                  icon: <Calendar size={18} className="text-primary" />,
                  label: '日時',
                  value: `${event.date} ${event.time}`,
                },
                {
                  icon: <MapPin size={18} className="text-primary" />,
                  label: '場所',
                  value: event.location,
                  sub: event.locationDetail,
                },
                {
                  icon: <Users size={18} className="text-primary" />,
                  label: '参加者',
                  value: `${event.current}/${event.max}名`,
                },
                {
                  icon: <Globe size={18} className="text-primary" />,
                  label: '対応言語',
                  value: event.languages.join(' / '),
                },
              ].map(({ icon, label, value, sub }) => (
                <div
                  key={label}
                  className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm"
                >
                  <div className="mt-0.5 flex-shrink-0">{icon}</div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium">{label}</p>
                    <p className="text-sm font-semibold text-dark mt-0.5">{value}</p>
                    {sub && <p className="text-xs text-gray-500 mt-0.5">{sub}</p>}
                  </div>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
              <h2 className="text-lg font-semibold text-dark">イベント詳細</h2>
              {event.description.map((para, i) => (
                <p key={i} className="text-gray-600 text-sm leading-relaxed">
                  {para}
                </p>
              ))}
            </div>

            {/* Highlights */}
            <div className="bg-primary/5 rounded-2xl p-6">
              <h2 className="text-lg font-semibold text-dark mb-4">参加特典</h2>
              <ul className="space-y-2">
                {event.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2.5 text-sm text-gray-700">
                    <Star size={14} className="text-primary flex-shrink-0 fill-primary" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            {/* Speakers */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-dark mb-4">スタッフ・ホスト</h2>
              <div className="space-y-4">
                {/* Organizer */}
                <div className="flex items-start gap-3 p-3 bg-primary/5 rounded-xl">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <User size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-dark">{event.organizer.name}</p>
                    <p className="text-xs text-primary font-medium">{event.organizer.role}</p>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">{event.organizer.bio}</p>
                  </div>
                </div>
                {/* Speakers */}
                {event.speakers.map((sp) => (
                  <div key={sp.name} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                    <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0 text-lg">
                      {sp.nationality}
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-dark">{sp.name}</p>
                      <p className="text-xs text-secondary font-medium">{sp.role}</p>
                      <p className="text-xs text-gray-500 mt-1 leading-relaxed">{sp.bio}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Attendee progress */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-dark mb-4">参加状況</h2>
              <div className="flex items-center gap-4 mb-3">
                <span className="text-3xl font-display font-bold text-primary">{event.current}</span>
                <span className="text-gray-400">/</span>
                <span className="text-xl font-semibold text-gray-400">{event.max}名</span>
                <span className="ml-auto text-sm font-medium text-orange-500">
                  残り{event.max - event.current}席
                </span>
              </div>
              <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-primary"
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                />
              </div>
              <p className="text-xs text-gray-400 mt-2">{pct}% 埋まっています</p>
            </div>
          </div>

          {/* Right / Sticky sidebar */}
          <div className="lg:w-80 xl:w-96 flex-shrink-0">
            <div className="lg:sticky lg:top-24">
              <div className="bg-white rounded-2xl shadow-md p-6 space-y-4">
                <h2 className="text-lg font-semibold text-dark">参加登録</h2>

                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-primary" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={14} className="text-primary" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={14} className="text-primary" />
                    <span className="line-clamp-1">{event.location}</span>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-4 text-center">
                  <p className="text-xs text-gray-400 mb-1">参加費</p>
                  <p className="text-2xl font-display font-bold text-primary">{event.fee}</p>
                </div>

                {isRegistered ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-center gap-2 bg-green-50 border border-green-200 rounded-xl py-3">
                      <CheckCircle2 size={18} className="text-green-500" />
                      <span className="text-green-700 font-semibold text-sm">参加済み</span>
                    </div>
                    <button
                      onClick={handleCancel}
                      className="w-full text-center text-xs text-gray-400 hover:text-red-500 transition-colors underline underline-offset-2"
                    >
                      参加をキャンセルする
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setShowModal(true)}
                    className="w-full py-3 rounded-xl bg-primary text-white font-semibold text-sm hover:bg-green-800 shadow-md hover:shadow-lg transition-all active:scale-95"
                  >
                    参加する
                  </button>
                )}

                <p className="text-xs text-gray-400 text-center leading-relaxed">
                  参加登録後、確認メールが届きます。<br />
                  変更・キャンセルはマイページから可能です。
                </p>
              </div>

              {/* Share card */}
              <div className="mt-4 bg-white rounded-2xl shadow-sm p-4 flex items-center justify-between">
                <span className="text-sm text-gray-500">このイベントをシェア</span>
                <button className="flex items-center gap-1.5 text-sm text-primary font-medium hover:text-green-800 transition-colors">
                  <Share2 size={14} />
                  シェア
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Related events */}
        <div className="mt-12">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-display font-semibold text-dark">関連イベント</h2>
            <Link
              href="../events"
              className="text-sm text-primary font-medium hover:text-green-800 flex items-center gap-1 transition-colors"
            >
              すべて見る <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {event.relatedEvents.map((re) => (
              <motion.div
                key={re.id}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="bg-white rounded-2xl shadow-sm overflow-hidden"
              >
                <div
                  className="h-24 flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, ${re.gradientFrom}, ${re.gradientTo})`,
                  }}
                >
                  <Calendar size={28} className="text-white/60" />
                </div>
                <div className="p-3">
                  <p className="font-semibold text-sm text-dark line-clamp-1">{re.title}</p>
                  <p className="text-xs text-gray-500 mt-1">{re.date}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-medium ${FORMAT_COLORS[re.format]}`}
                    >
                      {FORMAT_LABELS[re.format]}
                    </span>
                    <span className="text-xs font-semibold text-primary">{re.fee}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
