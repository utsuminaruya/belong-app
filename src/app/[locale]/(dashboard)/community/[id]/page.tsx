'use client';

import { useState, useRef, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  Hash,
  Users,
  Send,
  Smile,
  Languages,
  ChevronLeft,
  UserPlus,
  UserMinus,
  Menu,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// ---- Types ----
interface ChatMessage {
  id: string;
  userId: string;
  userName: string;
  userFlag: string;
  userInitial: string;
  userColor: string;
  content: string;
  contentTranslated?: string;
  originalLanguage: string;
  timestamp: string;
  showTranslation?: boolean;
}

interface Channel {
  id: string;
  name: string;
  unread: number;
}

interface CommunityInfo {
  id: string;
  name: string;
  description: string;
  emoji: string;
  members: number;
  online: number;
  bannerColor: string;
}

// ---- Mock data ----
const COMMUNITY_DATA: Record<string, CommunityInfo> = {
  '1': {
    id: '1',
    name: 'ベトナム人コミュニティ',
    description: '在日ベトナム人が集まるコミュニティです。生活情報から文化交流まで気軽に話し合いましょう。',
    emoji: '🇻🇳',
    members: 550,
    online: 34,
    bannerColor: 'from-red-500 to-red-700',
  },
  '2': {
    id: '2',
    name: '在日中国人ネットワーク',
    description: '中国出身の方々が繋がるコミュニティ。仕事・生活・文化について気軽に話し合えます。',
    emoji: '🇨🇳',
    members: 420,
    online: 21,
    bannerColor: 'from-yellow-500 to-red-600',
  },
  '3': {
    id: '3',
    name: '関東外国人ワーカーズ',
    description: '関東圏で働く外国人のためのコミュニティ。労働環境や生活情報をシェアしましょう。',
    emoji: '📍',
    members: 320,
    online: 18,
    bannerColor: 'from-blue-500 to-blue-700',
  },
};

const DEFAULT_COMMUNITY: CommunityInfo = {
  id: '0',
  name: 'コミュニティ',
  description: 'みんなで繋がるコミュニティです。',
  emoji: '👥',
  members: 100,
  online: 5,
  bannerColor: 'from-primary to-primary/80',
};

const CHANNELS: Channel[] = [
  { id: 'general', name: 'general', unread: 3 },
  { id: 'help', name: 'help', unread: 0 },
  { id: 'events', name: 'events', unread: 1 },
  { id: 'job', name: '仕事相談', unread: 0 },
];

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: '1',
    userId: 'u1',
    userName: 'Nguyen Van An',
    userFlag: '🇻🇳',
    userInitial: 'N',
    userColor: 'bg-red-500',
    content: 'Chào mọi người! Hôm nay thời tiết Tokyo đẹp quá nhỉ?',
    contentTranslated: 'みなさん、こんにちは！今日の東京の天気はとても良いですね？',
    originalLanguage: 'ベトナム語',
    timestamp: '10:23',
  },
  {
    id: '2',
    userId: 'u2',
    userName: '田中 美咲',
    userFlag: '🇯🇵',
    userInitial: '田',
    userColor: 'bg-pink-500',
    content: 'そうですね！桜が咲き始めていますよ。週末に花見に行きませんか？',
    originalLanguage: '日本語',
    timestamp: '10:25',
  },
  {
    id: '3',
    userId: 'u3',
    userName: 'Li Wei',
    userFlag: '🇨🇳',
    userInitial: 'L',
    userColor: 'bg-yellow-600',
    content: '好主意！我也想去看樱花。日本的樱花真的很漂亮。',
    contentTranslated: 'いい考えですね！私もお花見したいです。日本の桜は本当に綺麗ですね。',
    originalLanguage: '中国語',
    timestamp: '10:27',
  },
  {
    id: '4',
    userId: 'u4',
    userName: 'Santos Maria',
    userFlag: '🇧🇷',
    userInitial: 'S',
    userColor: 'bg-green-600',
    content: 'Onde é o melhor lugar para ver as cerejeiras em Tokyo?',
    contentTranslated: '東京でお花見に一番いい場所はどこですか？',
    originalLanguage: 'ポルトガル語',
    timestamp: '10:29',
  },
  {
    id: '5',
    userId: 'u2',
    userName: '田中 美咲',
    userFlag: '🇯🇵',
    userInitial: '田',
    userColor: 'bg-pink-500',
    content: '上野公園が有名ですよ！でも新宿御苑も素敵です。',
    originalLanguage: '日本語',
    timestamp: '10:31',
  },
  {
    id: '6',
    userId: 'u5',
    userName: 'Kim Jiyeon',
    userFlag: '🇰🇷',
    userInitial: 'K',
    userColor: 'bg-blue-500',
    content: '저도 공원에서 벚꽃 보고 싶어요! 같이 가도 될까요?',
    contentTranslated: '私も公園で桜を見たいです！一緒に行ってもいいですか？',
    originalLanguage: '韓国語',
    timestamp: '10:33',
  },
  {
    id: '7',
    userId: 'u1',
    userName: 'Nguyen Van An',
    userFlag: '🇻🇳',
    userInitial: 'N',
    userColor: 'bg-red-500',
    content: 'Tất nhiên rồi! Chúng ta cùng đi nhé. Ngày nào thì tiện?',
    contentTranslated: 'もちろんです！みんなで行きましょう。いつが都合いいですか？',
    originalLanguage: 'ベトナム語',
    timestamp: '10:35',
  },
  {
    id: '8',
    userId: 'u6',
    userName: 'Ahmed Hassan',
    userFlag: '🇪🇬',
    userInitial: 'A',
    userColor: 'bg-amber-600',
    content: '土曜日はどうですか？午前10時に上野駅で待ち合わせましょう！',
    originalLanguage: '日本語',
    timestamp: '10:37',
  },
];

const MY_USER_ID = 'me';

// ---- Helpers ----
function formatTime(date: Date): string {
  return date.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' });
}

// ---- Message bubble ----
function MessageBubble({
  message,
  onToggleTranslation,
}: {
  message: ChatMessage;
  onToggleTranslation: (id: string) => void;
}) {
  const isMe = message.userId === MY_USER_ID;

  return (
    <div className={`flex gap-3 group ${isMe ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar */}
      {!isMe && (
        <div className={`w-8 h-8 rounded-full ${message.userColor} flex items-center justify-center flex-shrink-0 text-white text-xs font-bold mt-0.5`}>
          {message.userInitial}
        </div>
      )}

      {/* Bubble content */}
      <div className={`max-w-[70%] ${isMe ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
        {/* Name and flag */}
        {!isMe && (
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-semibold text-gray-700">{message.userName}</span>
            <span className="text-sm">{message.userFlag}</span>
            <span className="text-[10px] text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded-full">
              {message.originalLanguage}
            </span>
          </div>
        )}

        {/* Message text */}
        <div
          className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
            isMe
              ? 'bg-primary text-white rounded-tr-sm'
              : 'bg-white text-dark rounded-tl-sm border border-gray-100'
          }`}
        >
          {message.content}
        </div>

        {/* Translation */}
        <AnimatePresence>
          {message.showTranslation && message.contentTranslated && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="px-4 py-2 rounded-xl bg-accent/20 border border-accent/30 text-xs text-dark leading-relaxed"
            >
              <span className="text-[10px] text-gray-400 block mb-0.5">翻訳（日本語）</span>
              {message.contentTranslated}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Timestamp and translate button */}
        <div className={`flex items-center gap-2 ${isMe ? 'flex-row-reverse' : ''}`}>
          <span className="text-[10px] text-gray-400">{message.timestamp}</span>
          {!isMe && message.contentTranslated && (
            <button
              onClick={() => onToggleTranslation(message.id)}
              className="opacity-0 group-hover:opacity-100 flex items-center gap-1 text-[10px] text-primary hover:underline transition-opacity"
            >
              <Languages className="w-3 h-3" />
              {message.showTranslation ? '原文を見る' : '翻訳する'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ---- Main Page ----
export default function CommunityDetailPage() {
  const params = useParams();
  const communityId = (params?.id as string) || '1';
  const community = COMMUNITY_DATA[communityId] || DEFAULT_COMMUNITY;

  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState('');
  const [activeChannel, setActiveChannel] = useState('general');
  const [joined, setJoined] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleToggleTranslation = (id: string) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, showTranslation: !m.showTranslation } : m))
    );
  };

  const handleSend = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      userId: MY_USER_ID,
      userName: '田中 花子',
      userFlag: '🇯🇵',
      userInitial: '花',
      userColor: 'bg-primary',
      content: trimmed,
      originalLanguage: '日本語',
      timestamp: formatTime(new Date()),
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputValue('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const activeChannelData = CHANNELS.find((c) => c.id === activeChannel);

  return (
    <div className="h-[calc(100vh-64px)] flex overflow-hidden">
      {/* Channel sidebar overlay (mobile) */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left: Channel list */}
      <aside
        className={`w-56 bg-white border-r border-gray-100 flex flex-col z-40 transition-transform duration-300
          fixed lg:static inset-y-0 left-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        {/* Community info */}
        <div className={`bg-gradient-to-br ${community.bannerColor} p-4 text-white`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{community.emoji}</span>
              <div>
                <h2 className="font-bold text-sm leading-tight">{community.name}</h2>
                <p className="text-[10px] text-white/80 mt-0.5">
                  {community.members.toLocaleString()}人 · {community.online}人オンライン
                </p>
              </div>
            </div>
            <button className="lg:hidden" onClick={() => setSidebarOpen(false)}>
              <X className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>

        {/* Channels */}
        <div className="flex-1 overflow-y-auto py-3 px-2">
          <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider px-2 mb-1">
            チャンネル
          </p>
          {CHANNELS.map((channel) => (
            <button
              key={channel.id}
              onClick={() => {
                setActiveChannel(channel.id);
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm transition-colors mb-0.5 ${
                activeChannel === channel.id
                  ? 'bg-primary/10 text-primary font-semibold'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
              }`}
            >
              <div className="flex items-center gap-2">
                <Hash className="w-3.5 h-3.5 flex-shrink-0" />
                <span>{channel.name}</span>
              </div>
              {channel.unread > 0 && (
                <span className="w-5 h-5 rounded-full bg-secondary text-white text-[10px] font-bold flex items-center justify-center">
                  {channel.unread}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Join / Leave */}
        <div className="p-3 border-t border-gray-100">
          <button
            onClick={() => setJoined(!joined)}
            className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all active:scale-95 ${
              joined
                ? 'bg-gray-100 text-gray-500 hover:bg-red-50 hover:text-red-500'
                : 'bg-primary text-white hover:bg-primary/90'
            }`}
          >
            {joined ? (
              <>
                <UserMinus className="w-4 h-4" />
                退出する
              </>
            ) : (
              <>
                <UserPlus className="w-4 h-4" />
                参加する
              </>
            )}
          </button>
        </div>
      </aside>

      {/* Right: Chat area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Chat header */}
        <div className="bg-white border-b border-gray-100 px-4 py-3 flex items-center gap-3 shadow-sm">
          <button
            className="lg:hidden p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-4 h-4" />
          </button>
          <Link href="/community" className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500">
            <ChevronLeft className="w-4 h-4" />
          </Link>
          <div className="flex items-center gap-2">
            <Hash className="w-4 h-4 text-gray-400" />
            <span className="font-semibold text-dark text-sm">{activeChannelData?.name || activeChannel}</span>
          </div>
          <div className="ml-auto flex items-center gap-2 text-gray-400">
            <Users className="w-4 h-4" />
            <span className="text-xs">{community.online}</span>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-gray-50/50">
          {/* Channel welcome */}
          <div className="text-center py-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2">
              <Hash className="w-6 h-6 text-primary" />
            </div>
            <p className="font-semibold text-dark text-sm">#{activeChannelData?.name || activeChannel} へようこそ</p>
            <p className="text-xs text-gray-400 mt-1">このチャンネルの最初のメッセージです</p>
          </div>

          {messages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message}
              onToggleTranslation={handleToggleTranslation}
            />
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Message input */}
        <div className="bg-white border-t border-gray-100 px-4 py-3">
          <div className="flex items-center gap-2 bg-gray-50 rounded-xl border border-gray-200 px-3 py-2 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-all">
            <button className="p-1 text-gray-400 hover:text-primary transition-colors flex-shrink-0">
              <Smile className="w-5 h-5" />
            </button>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={`#${activeChannelData?.name || activeChannel} にメッセージを送る...`}
              className="flex-1 bg-transparent text-sm text-dark placeholder:text-gray-400 outline-none"
              disabled={!joined}
            />
            <button
              onClick={handleSend}
              disabled={!inputValue.trim() || !joined}
              className="p-1.5 rounded-lg bg-primary text-white hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-95 flex-shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          {!joined && (
            <p className="text-xs text-gray-400 text-center mt-2">
              メッセージを送るにはコミュニティに参加してください
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
