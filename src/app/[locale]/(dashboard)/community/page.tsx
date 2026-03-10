'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, Users, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

// ---- Types ----
type CategoryKey = 'all' | 'nationality' | 'region' | 'industry' | 'interest' | 'support';

interface Community {
  id: string;
  name: string;
  description: string;
  emoji: string;
  iconBg: string;
  members: number;
  category: CategoryKey;
  categoryLabel: string;
  joined: boolean;
  language: string;
}

// ---- Constants ----
const CATEGORIES: { key: CategoryKey; label: string }[] = [
  { key: 'all', label: 'すべて' },
  { key: 'nationality', label: '国籍別' },
  { key: 'region', label: '地域別' },
  { key: 'industry', label: '業界別' },
  { key: 'interest', label: '趣味・関心' },
  { key: 'support', label: 'サポート' },
];

const COMMUNITIES: Community[] = [
  {
    id: '1',
    name: 'ベトナム人コミュニティ',
    description: '在日ベトナム人が集まるコミュニティ。生活情報から文化交流まで幅広く交流しましょう。',
    emoji: '🇻🇳',
    iconBg: 'bg-red-50',
    members: 550,
    category: 'nationality',
    categoryLabel: '国籍別',
    joined: true,
    language: 'ベトナム語・日本語',
  },
  {
    id: '2',
    name: '在日中国人ネットワーク',
    description: '中国出身の方々が繋がるコミュニティ。仕事、生活、文化について気軽に話し合えます。',
    emoji: '🇨🇳',
    iconBg: 'bg-yellow-50',
    members: 420,
    category: 'nationality',
    categoryLabel: '国籍別',
    joined: false,
    language: '中国語・日本語',
  },
  {
    id: '3',
    name: '関東外国人ワーカーズ',
    description: '関東圏で働く外国人のためのコミュニティ。労働環境や生活情報をシェアしましょう。',
    emoji: '📍',
    iconBg: 'bg-blue-50',
    members: 320,
    category: 'region',
    categoryLabel: '地域別',
    joined: true,
    language: '多言語対応',
  },
  {
    id: '4',
    name: '製造業外国人ネットワーク',
    description: '製造業で働く外国人労働者のコミュニティ。仕事の悩みや情報を共有しましょう。',
    emoji: '🏭',
    iconBg: 'bg-gray-50',
    members: 280,
    category: 'industry',
    categoryLabel: '業界別',
    joined: false,
    language: '多言語対応',
  },
  {
    id: '5',
    name: '日本語学習サポート',
    description: '日本語を学びたい方のためのサポートコミュニティ。お互い教え合いましょう。',
    emoji: '📚',
    iconBg: 'bg-green-50',
    members: 680,
    category: 'support',
    categoryLabel: 'サポート',
    joined: true,
    language: '多言語対応',
  },
  {
    id: '6',
    name: '新来日サポートグループ',
    description: '日本に来たばかりの方を支援するグループ。手続き、生活、何でも相談できます。',
    emoji: '🆕',
    iconBg: 'bg-purple-50',
    members: 190,
    category: 'support',
    categoryLabel: 'サポート',
    joined: false,
    language: '多言語対応',
  },
];

// ---- Community Card ----
function CommunityCard({ community, onToggleJoin }: {
  community: Community;
  onToggleJoin: (id: string) => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.25 }}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex flex-col gap-4 hover:shadow-md transition-shadow"
    >
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className={`w-14 h-14 rounded-2xl ${community.iconBg} flex items-center justify-center flex-shrink-0 text-3xl`}>
          {community.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-bold text-dark text-sm leading-snug">{community.name}</h3>
            {community.joined && (
              <span className="flex-shrink-0 px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold border border-primary/20">
                参加中
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 mt-1">
            <span className="px-2 py-0.5 rounded-full bg-accent/30 text-dark text-[10px] font-medium">
              {community.categoryLabel}
            </span>
            <span className="text-[10px] text-gray-400">{community.language}</span>
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{community.description}</p>

      {/* Footer */}
      <div className="flex items-center justify-between mt-auto">
        <div className="flex items-center gap-1.5 text-gray-400">
          <Users className="w-3.5 h-3.5" />
          <span className="text-xs font-medium">{community.members.toLocaleString()}+ 人</span>
        </div>
        <div className="flex items-center gap-2">
          <Link href={`/community/${community.id}`}>
            <button className="flex items-center gap-1 text-xs text-primary font-medium hover:underline">
              詳細 <ChevronRight className="w-3 h-3" />
            </button>
          </Link>
          <button
            onClick={() => onToggleJoin(community.id)}
            className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all active:scale-95 ${
              community.joined
                ? 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                : 'bg-primary text-white hover:bg-primary/90 shadow-sm'
            }`}
          >
            {community.joined ? '参加中' : '参加する'}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ---- Main Page ----
export default function CommunityPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [communities, setCommunities] = useState<Community[]>(COMMUNITIES);

  const filteredCommunities = useMemo(() => {
    return communities.filter((c) => {
      const matchesCategory = activeCategory === 'all' || c.category === activeCategory;
      const matchesSearch =
        searchQuery === '' ||
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [communities, activeCategory, searchQuery]);

  const handleToggleJoin = (id: string) => {
    setCommunities((prev) =>
      prev.map((c) => (c.id === id ? { ...c, joined: !c.joined } : c))
    );
  };

  const joinedCount = communities.filter((c) => c.joined).length;

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-6"
      >
        <h1 className="text-2xl font-bold text-dark">コミュニティ</h1>
        <p className="text-gray-500 text-sm mt-1">
          {joinedCount}個のコミュニティに参加中 · {COMMUNITIES.length}個のコミュニティ
        </p>
      </motion.div>

      {/* Search bar */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.05 }}
        className="relative mb-4"
      >
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="コミュニティを検索..."
          className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all shadow-sm"
        />
      </motion.div>

      {/* Category filter tabs */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide"
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key)}
            className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
              activeCategory === cat.key
                ? 'bg-primary text-white shadow-md'
                : 'bg-white text-gray-500 border border-gray-200 hover:border-primary hover:text-primary'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </motion.div>

      {/* Community grid */}
      {filteredCommunities.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-gray-400 text-lg mb-2">コミュニティが見つかりません</p>
          <p className="text-gray-300 text-sm">検索条件を変更してみてください</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCommunities.map((community, i) => (
            <motion.div
              key={community.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.05 }}
            >
              <CommunityCard community={community} onToggleJoin={handleToggleJoin} />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
