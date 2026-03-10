'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  X,
  Crown,
  Zap,
  Shield,
  Star,
  ChevronLeft,
  CreditCard,
  Loader2,
} from 'lucide-react';
import Link from 'next/link';

// ─── Plan data ────────────────────────────────────────────────────────────────

type PlanKey = 'FREE' | 'BASIC' | 'STANDARD' | 'PREMIUM';

interface Feature {
  text: string;
  free: boolean | string;
  basic: boolean | string;
  standard: boolean | string;
  premium: boolean | string;
}

const PLANS: Record<
  PlanKey,
  {
    label: string;
    price: string;
    priceNum: number;
    tagline: string;
    color: string;
    bgColor: string;
    borderColor: string;
    textColor: string;
    icon: React.ReactNode;
    popular?: boolean;
  }
> = {
  FREE: {
    label: 'FREE',
    price: '¥0',
    priceNum: 0,
    tagline: '基本機能を無料で',
    color: 'text-gray-600',
    bgColor: 'bg-gray-50',
    borderColor: 'border-gray-200',
    textColor: 'text-gray-700',
    icon: <Star size={18} className="text-gray-400" />,
  },
  BASIC: {
    label: 'BASIC',
    price: '¥3,000',
    priceNum: 3000,
    tagline: 'コミュニティ＋AI機能',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    textColor: 'text-blue-700',
    icon: <Zap size={18} className="text-blue-500" />,
  },
  STANDARD: {
    label: 'STANDARD',
    price: '¥4,000',
    priceNum: 4000,
    tagline: 'キャリア＋メンタルケア',
    color: 'text-primary',
    bgColor: 'bg-primary/5',
    borderColor: 'border-primary',
    textColor: 'text-primary',
    icon: <Shield size={18} className="text-primary" />,
    popular: true,
  },
  PREMIUM: {
    label: 'PREMIUM',
    price: '¥5,000',
    priceNum: 5000,
    tagline: '全機能・VIP優先対応',
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-50',
    borderColor: 'border-yellow-300',
    textColor: 'text-yellow-700',
    icon: <Crown size={18} className="text-yellow-500" />,
  },
};

const PLAN_ORDER: PlanKey[] = ['FREE', 'BASIC', 'STANDARD', 'PREMIUM'];

const FEATURES: Feature[] = [
  {
    text: 'コミュニティ閲覧',
    free: true,
    basic: true,
    standard: true,
    premium: true,
  },
  {
    text: 'コミュニティ投稿',
    free: false,
    basic: true,
    standard: true,
    premium: true,
  },
  {
    text: 'AIチャット',
    free: '月3回',
    basic: '無制限',
    standard: '無制限',
    premium: '無制限',
  },
  {
    text: 'イベント参加',
    free: '一般枠',
    basic: '優先枠',
    standard: '優先枠',
    premium: 'VIP枠',
  },
  {
    text: 'キャリアサポート',
    free: false,
    basic: '基本のみ',
    standard: 'フル',
    premium: 'フル+個別',
  },
  {
    text: 'メンタルケア相談',
    free: false,
    basic: false,
    standard: '月2回',
    premium: '無制限',
  },
  {
    text: '日本語学習コンテンツ',
    free: '基本',
    basic: '全コンテンツ',
    standard: '全コンテンツ',
    premium: '全コンテンツ',
  },
  {
    text: '求人紹介サービス',
    free: false,
    basic: false,
    standard: true,
    premium: true,
  },
  {
    text: '優先カスタマーサポート',
    free: false,
    basic: false,
    standard: false,
    premium: '24/7',
  },
  {
    text: '多言語翻訳機能',
    free: false,
    basic: true,
    standard: true,
    premium: true,
  },
];

// ─── Feature cell ─────────────────────────────────────────────────────────────

function FeatureCell({ value }: { value: boolean | string }) {
  if (value === true)
    return <Check size={16} className="mx-auto text-green-500" />;
  if (value === false)
    return <X size={16} className="mx-auto text-gray-300" />;
  return (
    <span className="text-xs text-center font-medium text-primary">
      {value}
    </span>
  );
}

// ─── Plan Card ────────────────────────────────────────────────────────────────

function PlanCard({
  planKey,
  isCurrent,
  onSelect,
  loading,
}: {
  planKey: PlanKey;
  isCurrent: boolean;
  onSelect: (planKey: PlanKey) => void;
  loading: boolean;
}) {
  const plan = PLANS[planKey];
  const currentIdx = PLAN_ORDER.indexOf('STANDARD');
  const thisIdx = PLAN_ORDER.indexOf(planKey);
  const isUpgrade = thisIdx > currentIdx;
  const isDowngrade = thisIdx < currentIdx;

  return (
    <motion.div
      whileHover={isCurrent ? {} : { y: -4 }}
      transition={{ duration: 0.2 }}
      className={`relative rounded-2xl border-2 p-5 flex flex-col gap-4 transition-all duration-200 ${
        isCurrent
          ? `${plan.borderColor} ${plan.bgColor} shadow-lg`
          : 'border-gray-100 bg-white hover:shadow-md'
      }`}
    >
      {/* Popular badge */}
      {plan.popular && !isCurrent && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap shadow-md">
            人気No.1
          </span>
        </div>
      )}

      {/* Current badge */}
      {isCurrent && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className={`text-white text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap shadow-md bg-primary`}>
            現在のプラン
          </span>
        </div>
      )}

      <div className="flex items-center gap-2">
        {plan.icon}
        <span className={`font-bold text-sm ${plan.textColor}`}>{plan.label}</span>
      </div>

      <div>
        <p className="text-2xl font-display font-bold text-dark leading-none">
          {plan.price}
        </p>
        <p className="text-xs text-gray-400 mt-0.5">/月（税込）</p>
      </div>

      <p className="text-xs text-gray-500 leading-relaxed">{plan.tagline}</p>

      <ul className="space-y-1.5 flex-1">
        {FEATURES.slice(0, 5).map((f) => {
          const val = f[planKey.toLowerCase() as keyof Feature] as boolean | string;
          return (
            <li key={f.text} className="flex items-center gap-2 text-xs">
              {val === true ? (
                <Check size={12} className="text-green-500 flex-shrink-0" />
              ) : val === false ? (
                <X size={12} className="text-gray-300 flex-shrink-0" />
              ) : (
                <Check size={12} className="text-primary flex-shrink-0" />
              )}
              <span className={val === false ? 'text-gray-400' : 'text-gray-700'}>
                {val === false ? f.text : typeof val === 'string' ? `${f.text}（${val}）` : f.text}
              </span>
            </li>
          );
        })}
      </ul>

      {isCurrent ? (
        <div className="py-2.5 rounded-xl text-center text-sm font-medium text-primary bg-primary/10">
          現在のプラン
        </div>
      ) : (
        <button
          onClick={() => onSelect(planKey)}
          disabled={loading}
          className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 active:scale-95 flex items-center justify-center gap-2 ${
            isUpgrade
              ? 'bg-primary text-white hover:bg-green-800 shadow-sm hover:shadow-md'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          {loading ? (
            <Loader2 size={14} className="animate-spin" />
          ) : isUpgrade ? (
            'アップグレード'
          ) : (
            'ダウングレード'
          )}
        </button>
      )}
    </motion.div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function SubscriptionPage() {
  const [currentPlan] = useState<PlanKey>('STANDARD');
  const [loadingPlan, setLoadingPlan] = useState<PlanKey | null>(null);

  const handleSelect = async (planKey: PlanKey) => {
    setLoadingPlan(planKey);
    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan: planKey }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.url) window.location.href = data.url;
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back */}
      <Link
        href="../profile"
        className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-primary transition-colors mb-6 group"
      >
        <ChevronLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
        プロフィールに戻る
      </Link>

      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-display font-bold text-dark">料金プラン</h1>
        <p className="text-gray-500 mt-2 text-sm max-w-md mx-auto">
          あなたのニーズに合ったプランを選んで、在日生活をもっと充実させましょう
        </p>
      </div>

      {/* Plan cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
        {PLAN_ORDER.map((planKey) => (
          <PlanCard
            key={planKey}
            planKey={planKey}
            isCurrent={planKey === currentPlan}
            onSelect={handleSelect}
            loading={loadingPlan === planKey}
          />
        ))}
      </div>

      {/* Feature comparison table */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100">
          <h2 className="font-semibold text-dark text-lg">機能比較表</h2>
          <p className="text-sm text-gray-400 mt-1">全プランの機能を詳しく比較できます</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px]">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left px-6 py-4 text-sm font-medium text-gray-500 w-40">
                  機能
                </th>
                {PLAN_ORDER.map((planKey) => {
                  const plan = PLANS[planKey];
                  const isCurrent = planKey === currentPlan;
                  return (
                    <th
                      key={planKey}
                      className={`px-4 py-4 text-center ${
                        isCurrent ? 'bg-primary/5' : ''
                      }`}
                    >
                      <div className="flex flex-col items-center gap-1">
                        <span
                          className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${plan.bgColor} ${plan.textColor}`}
                        >
                          {plan.label}
                        </span>
                        <span className="text-sm font-display font-bold text-dark">
                          {plan.price}
                        </span>
                        {isCurrent && (
                          <span className="text-xs text-primary font-medium">現在</span>
                        )}
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {FEATURES.map((feature, idx) => (
                <tr
                  key={feature.text}
                  className={`border-b border-gray-50 last:border-0 ${
                    idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'
                  }`}
                >
                  <td className="px-6 py-3 text-sm text-gray-700 font-medium">
                    {feature.text}
                  </td>
                  {PLAN_ORDER.map((planKey) => {
                    const val = feature[planKey.toLowerCase() as keyof Feature] as boolean | string;
                    const isCurrent = planKey === currentPlan;
                    return (
                      <td
                        key={planKey}
                        className={`px-4 py-3 text-center ${isCurrent ? 'bg-primary/5' : ''}`}
                      >
                        <FeatureCell value={val} />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* FAQ / Notes */}
      <div className="mt-8 bg-primary/5 rounded-2xl p-6 space-y-4">
        <h3 className="font-semibold text-dark">よくある質問</h3>
        <div className="space-y-3">
          {[
            {
              q: 'いつでもキャンセルできますか？',
              a: 'はい。次回更新日の前日までにキャンセルすれば、翌月から課金されません。',
            },
            {
              q: 'プランのアップグレードはいつから有効ですか？',
              a: '決済完了後、即時に新しいプランが適用されます。',
            },
            {
              q: '支払い方法は何が使えますか？',
              a: 'クレジットカード（Visa、Mastercard、JCB）とデビットカードに対応しています。',
            },
          ].map(({ q, a }) => (
            <div key={q} className="bg-white rounded-xl p-4">
              <p className="text-sm font-semibold text-dark flex items-center gap-2">
                <span className="text-primary">Q.</span>
                {q}
              </p>
              <p className="text-sm text-gray-500 mt-1.5 ml-5">{a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stripe badge */}
      <div className="mt-6 text-center flex items-center justify-center gap-2 text-xs text-gray-400">
        <CreditCard size={14} />
        <span>決済はStripeによって安全に処理されます</span>
      </div>
    </div>
  );
}
