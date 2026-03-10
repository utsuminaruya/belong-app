'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight,
  ChevronLeft,
  Check,
  Users,
  MapPin,
  Globe,
  Briefcase,
  Heart,
  Star,
  Zap,
  Crown,
} from 'lucide-react';

// ---- Data ----

const NATIONALITIES = [
  { code: 'VN', label: 'ベトナム', flag: '🇻🇳' },
  { code: 'CN', label: '中国', flag: '🇨🇳' },
  { code: 'PH', label: 'フィリピン', flag: '🇵🇭' },
  { code: 'BR', label: 'ブラジル', flag: '🇧🇷' },
  { code: 'NP', label: 'ネパール', flag: '🇳🇵' },
  { code: 'MM', label: 'ミャンマー', flag: '🇲🇲' },
  { code: 'ID', label: 'インドネシア', flag: '🇮🇩' },
  { code: 'KR', label: '韓国', flag: '🇰🇷' },
  { code: 'TH', label: 'タイ', flag: '🇹🇭' },
  { code: 'LK', label: 'スリランカ', flag: '🇱🇰' },
  { code: 'IN', label: 'インド', flag: '🇮🇳' },
  { code: 'PK', label: 'パキスタン', flag: '🇵🇰' },
  { code: 'US', label: 'アメリカ', flag: '🇺🇸' },
  { code: 'PE', label: 'ペルー', flag: '🇵🇪' },
  { code: 'OTHER', label: 'その他', flag: '🌍' },
];

const LANGUAGES = [
  'ベトナム語', '中国語', 'タガログ語', 'ポルトガル語',
  'ネパール語', 'ミャンマー語', 'インドネシア語', '韓国語',
  'タイ語', 'シンハラ語', 'ヒンディー語', '英語', 'その他',
];

const VISA_TYPES = [
  '技能実習', '特定技能1号', '特定技能2号', '技術・人文知識・国際業務',
  '経営・管理', '留学', '家族滞在', '定住者', '永住者',
  '日本人の配偶者等', 'その他',
];

const PREFECTURES = [
  '北海道', '青森県', '岩手県', '宮城県', '秋田県', '山形県', '福島県',
  '茨城県', '栃木県', '群馬県', '埼玉県', '千葉県', '東京都', '神奈川県',
  '新潟県', '富山県', '石川県', '福井県', '山梨県', '長野県', '岐阜県',
  '静岡県', '愛知県', '三重県', '滋賀県', '京都府', '大阪府', '兵庫県',
  '奈良県', '和歌山県', '鳥取県', '島根県', '岡山県', '広島県', '山口県',
  '徳島県', '香川県', '愛媛県', '高知県', '福岡県', '佐賀県', '長崎県',
  '熊本県', '大分県', '宮崎県', '鹿児島県', '沖縄県',
];

const UCLA_QUESTIONS = [
  '仲間がいないと感じることはどれくらいありますか？',
  '疎外されていると感じることはどれくらいありますか？',
  '孤立していると感じることはどれくらいありますか？',
  '人とのつながりが少ないと感じることはどれくらいありますか？',
  '誰とも分かり合えないと感じることはどれくらいありますか？',
  '自分の周りに人がいないと感じることはどれくらいありますか？',
  '他の人たちとの共通点がないと感じることはどれくらいありますか？',
  'ひとりぼっちだと感じることはどれくらいありますか？',
];

const UCLA_OPTIONS = ['全くない', 'めったにない', '時々ある', 'よくある', 'いつもある'];

const COMMUNITIES = [
  {
    id: 'vn',
    name: 'ベトナム人コミュニティ',
    flag: '🇻🇳',
    members: 1240,
    description: '在日ベトナム人のための情報交換・交流の場',
    color: 'from-red-400 to-red-600',
  },
  {
    id: 'tech',
    name: 'IT・テックコミュニティ',
    flag: '💻',
    members: 890,
    description: '日本のIT業界で働く外国人エンジニアの交流',
    color: 'from-blue-400 to-blue-600',
  },
  {
    id: 'newcomer',
    name: '来日1年以内の方',
    flag: '🌸',
    members: 654,
    description: '日本生活を始めたばかりの方の相互サポート',
    color: 'from-pink-400 to-pink-600',
  },
];

const PLANS = [
  {
    id: 'free',
    name: 'FREE',
    price: '¥0',
    period: '/月',
    description: 'まずは無料で体験',
    icon: Star,
    color: 'border-gray-200',
    bg: 'bg-gray-50',
    features: ['コミュニティ閲覧', 'AIチャット（月5回）', 'イベント情報閲覧'],
    cta: '無料で始める',
    recommended: false,
  },
  {
    id: 'basic',
    name: 'BASIC',
    price: '¥500',
    period: '/月',
    description: '日常的に使いたい方に',
    icon: Zap,
    color: 'border-secondary',
    bg: 'bg-secondary/5',
    features: ['コミュニティ参加・投稿', 'AIチャット（月30回）', 'イベント参加', '孤独感セルフチェック'],
    cta: 'BASICを始める',
    recommended: false,
  },
  {
    id: 'standard',
    name: 'STANDARD',
    price: '¥1,500',
    period: '/月',
    description: '充実したサポートが欲しい方に',
    icon: Heart,
    color: 'border-primary',
    bg: 'bg-primary/5',
    features: ['全コミュニティアクセス', 'AIチャット無制限', 'イベント優先参加', 'メンタルヘルスサポート', 'キャリア相談'],
    cta: 'STANDARDを始める',
    recommended: true,
  },
  {
    id: 'premium',
    name: 'PREMIUM',
    price: '¥3,000',
    period: '/月',
    description: '最高のサポートを求める方に',
    icon: Crown,
    color: 'border-accent',
    bg: 'bg-accent/10',
    features: ['全機能アクセス', 'AIチャット無制限（優先）', '1対1メンタリング', '専門家相談', 'キャリアマッチング'],
    cta: 'PREMIUMを始める',
    recommended: false,
  },
];

// ---- Step components ----

function Step1({
  data,
  onChange,
}: {
  data: { name: string; nationality: string; nativeLanguage: string; nationalitySearch: string };
  onChange: (key: string, value: string) => void;
}) {
  const filtered = NATIONALITIES.filter(
    (n) =>
      n.label.includes(data.nationalitySearch) ||
      n.code.toLowerCase().includes(data.nationalitySearch.toLowerCase())
  );

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-dark mb-1.5">お名前 <span className="text-red-400">*</span></label>
        <input
          type="text"
          value={data.name}
          onChange={(e) => onChange('name', e.target.value)}
          placeholder="山田 太郎 / Nguyen Van A"
          className="input-field"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-dark mb-1.5">国籍 <span className="text-red-400">*</span></label>
        <input
          type="text"
          value={data.nationalitySearch}
          onChange={(e) => onChange('nationalitySearch', e.target.value)}
          placeholder="国名で検索..."
          className="input-field mb-2"
        />
        <div className="grid grid-cols-3 gap-2 max-h-44 overflow-y-auto pr-1">
          {filtered.map((n) => (
            <button
              key={n.code}
              type="button"
              onClick={() => { onChange('nationality', n.code); onChange('nationalitySearch', n.label); }}
              className={[
                'flex flex-col items-center gap-1 p-2 rounded-xl text-xs font-medium border-2 transition-all duration-200',
                data.nationality === n.code
                  ? 'border-primary bg-primary-50 text-primary'
                  : 'border-transparent bg-gray-50 text-dark hover:border-gray-200',
              ].join(' ')}
            >
              <span className="text-xl">{n.flag}</span>
              <span className="text-center leading-tight">{n.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-dark mb-1.5">母国語 <span className="text-red-400">*</span></label>
        <select
          value={data.nativeLanguage}
          onChange={(e) => onChange('nativeLanguage', e.target.value)}
          className="input-field"
        >
          <option value="">選択してください</option>
          {LANGUAGES.map((lang) => (
            <option key={lang} value={lang}>{lang}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

function Step2({
  data,
  onChange,
}: {
  data: { yearsInJapan: string; visaType: string; prefecture: string };
  onChange: (key: string, value: string) => void;
}) {
  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-dark mb-2">
          日本在住年数 <span className="text-red-400">*</span>
        </label>
        <div className="flex items-center gap-3">
          <input
            type="range"
            min={0}
            max={20}
            value={data.yearsInJapan || '0'}
            onChange={(e) => onChange('yearsInJapan', e.target.value)}
            className="flex-1 accent-primary"
          />
          <span className="text-lg font-bold text-primary w-16 text-right">
            {data.yearsInJapan || '0'}
            {parseInt(data.yearsInJapan || '0') >= 20 ? '+' : ''}年
          </span>
        </div>
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>0年</span>
          <span>5年</span>
          <span>10年</span>
          <span>15年</span>
          <span>20年+</span>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-dark mb-1.5">
          ビザの種類 <span className="text-red-400">*</span>
        </label>
        <select
          value={data.visaType}
          onChange={(e) => onChange('visaType', e.target.value)}
          className="input-field"
        >
          <option value="">選択してください</option>
          {VISA_TYPES.map((v) => (
            <option key={v} value={v}>{v}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-dark mb-1.5">
          お住まいの都道府県 <span className="text-red-400">*</span>
        </label>
        <select
          value={data.prefecture}
          onChange={(e) => onChange('prefecture', e.target.value)}
          className="input-field"
        >
          <option value="">選択してください</option>
          {PREFECTURES.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

function Step3({
  answers,
  onAnswer,
}: {
  answers: number[];
  onAnswer: (index: number, value: number) => void;
}) {
  return (
    <div className="space-y-5">
      <p className="text-sm text-gray-500 bg-primary-50 border border-primary-100 rounded-xl p-3 leading-relaxed">
        以下の8つの質問にお答えください。日常的にどのくらいの頻度で感じるかを選んでください。
      </p>
      {UCLA_QUESTIONS.map((question, i) => (
        <div key={i} className="space-y-2">
          <p className="text-sm font-medium text-dark">
            <span className="text-primary font-bold mr-1.5">Q{i + 1}.</span>
            {question}
          </p>
          <div className="grid grid-cols-5 gap-1.5">
            {UCLA_OPTIONS.map((option, j) => (
              <button
                key={j}
                type="button"
                onClick={() => onAnswer(i, j + 1)}
                className={[
                  'py-1.5 px-1 rounded-lg text-xs font-medium border-2 transition-all duration-200 text-center',
                  answers[i] === j + 1
                    ? 'border-primary bg-primary text-white'
                    : 'border-gray-200 bg-white text-gray-600 hover:border-primary-200 hover:bg-primary-50',
                ].join(' ')}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function Step4({ onJoin }: { onJoin: (id: string) => void; joined: string[] }) {
  const [joinedSet, setJoinedSet] = useState<Set<string>>(new Set());

  function toggle(id: string) {
    setJoinedSet((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    onJoin(id);
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-500">
        あなたのプロフィールに基づいて、おすすめのコミュニティを厳選しました。
      </p>
      {COMMUNITIES.map((c) => (
        <div
          key={c.id}
          className="border-2 border-gray-100 rounded-2xl overflow-hidden hover:border-primary-200 transition-all duration-200"
        >
          <div className={`h-2 bg-gradient-to-r ${c.color}`} />
          <div className="p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="text-3xl">{c.flag}</div>
                <div>
                  <h3 className="font-semibold text-dark text-sm">{c.name}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{c.description}</p>
                  <div className="flex items-center gap-1 mt-1.5 text-xs text-gray-400">
                    <Users size={12} />
                    <span>{c.members.toLocaleString()}人が参加中</span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => toggle(c.id)}
                className={[
                  'shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200',
                  joinedSet.has(c.id)
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-primary-50 hover:text-primary',
                ].join(' ')}
              >
                {joinedSet.has(c.id) ? (
                  <>
                    <Check size={12} />
                    参加済み
                  </>
                ) : (
                  '参加する'
                )}
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function Step5({
  selectedPlan,
  onSelect,
}: {
  selectedPlan: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="space-y-3">
      <p className="text-sm text-gray-500">
        いつでも変更できます。まずは無料プランでお試しください。
      </p>
      {PLANS.map((plan) => {
        const Icon = plan.icon;
        const isSelected = selectedPlan === plan.id;
        return (
          <button
            key={plan.id}
            type="button"
            onClick={() => onSelect(plan.id)}
            className={[
              'w-full text-left border-2 rounded-2xl p-4 transition-all duration-200 relative',
              isSelected ? 'border-primary shadow-md shadow-primary/10' : plan.color,
              plan.bg,
            ].join(' ')}
          >
            {plan.recommended && (
              <span className="absolute top-3 right-3 bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full">
                おすすめ
              </span>
            )}
            <div className="flex items-start gap-3">
              <div
                className={[
                  'w-8 h-8 rounded-xl flex items-center justify-center shrink-0',
                  isSelected ? 'bg-primary text-white' : 'bg-white text-primary shadow-sm',
                ].join(' ')}
              >
                <Icon size={16} />
              </div>
              <div className="flex-1">
                <div className="flex items-baseline gap-1 mb-0.5">
                  <span className="font-display font-bold text-dark">{plan.name}</span>
                  <span className="ml-auto text-lg font-bold text-primary">{plan.price}</span>
                  <span className="text-xs text-gray-400">{plan.period}</span>
                </div>
                <p className="text-xs text-gray-500 mb-2">{plan.description}</p>
                <div className="flex flex-wrap gap-1">
                  {plan.features.slice(0, 3).map((f) => (
                    <span key={f} className="text-xs bg-white/60 text-gray-600 px-2 py-0.5 rounded-full border border-gray-100">
                      {f}
                    </span>
                  ))}
                  {plan.features.length > 3 && (
                    <span className="text-xs text-gray-400">+{plan.features.length - 3}個</span>
                  )}
                </div>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}

// ---- Main onboarding ----

type FormData = {
  name: string;
  nationality: string;
  nationalitySearch: string;
  nativeLanguage: string;
  yearsInJapan: string;
  visaType: string;
  prefecture: string;
  uclaAnswers: number[];
  joinedCommunities: string[];
  selectedPlan: string;
};

const STEPS = [
  { title: '基本情報', subtitle: 'あなたについて教えてください', icon: Globe },
  { title: '日本での生活', subtitle: '日本生活の状況を教えてください', icon: MapPin },
  { title: '孤独感チェック', subtitle: 'UCLA孤独感尺度（8問）', icon: Heart },
  { title: 'コミュニティ', subtitle: 'おすすめのコミュニティに参加しよう', icon: Users },
  { title: 'プラン選択', subtitle: 'あなたに合ったプランを選びましょう', icon: Briefcase },
];

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 60 : -60,
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({
    x: dir > 0 ? -60 : 60,
    opacity: 0,
  }),
};

export default function OnboardingPage() {
  const tCommon = useTranslations('common');
  const locale = useLocale();
  const router = useRouter();

  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState<FormData>({
    name: '',
    nationality: '',
    nationalitySearch: '',
    nativeLanguage: '',
    yearsInJapan: '0',
    visaType: '',
    prefecture: '',
    uclaAnswers: Array(8).fill(0),
    joinedCommunities: [],
    selectedPlan: 'free',
  });

  function updateField(key: string, value: string) {
    setFormData((prev) => ({ ...prev, [key]: value }));
  }

  function updateUclaAnswer(index: number, value: number) {
    setFormData((prev) => {
      const next = [...prev.uclaAnswers];
      next[index] = value;
      return { ...prev, uclaAnswers: next };
    });
  }

  function toggleCommunity(id: string) {
    setFormData((prev) => {
      const set = new Set(prev.joinedCommunities);
      if (set.has(id)) set.delete(id);
      else set.add(id);
      return { ...prev, joinedCommunities: Array.from(set) };
    });
  }

  function canProceed(): boolean {
    if (step === 0) return !!(formData.name && formData.nationality && formData.nativeLanguage);
    if (step === 1) return !!(formData.yearsInJapan && formData.visaType && formData.prefecture);
    if (step === 2) return formData.uclaAnswers.every((a) => a > 0);
    return true;
  }

  function goNext() {
    if (!canProceed()) return;
    setDirection(1);
    setStep((s) => s + 1);
  }

  function goBack() {
    setDirection(-1);
    setStep((s) => s - 1);
  }

  async function handleFinish() {
    setSubmitting(true);
    try {
      // TODO: save onboarding data to Supabase
      await new Promise((r) => setTimeout(r, 1200));
      router.push(`/${locale}/home`);
    } catch {
      setSubmitting(false);
    }
  }

  const progress = ((step + 1) / STEPS.length) * 100;
  const currentStep = STEPS[step];
  const StepIcon = currentStep.icon;

  return (
    <div className="p-6 sm:p-8">
      {/* Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
              <StepIcon size={14} className="text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold text-dark leading-tight">{currentStep.title}</p>
              <p className="text-xs text-gray-400">{currentStep.subtitle}</p>
            </div>
          </div>
          <span className="text-xs text-gray-400 font-medium">
            {step + 1} / {STEPS.length}
          </span>
        </div>

        {/* Progress bar */}
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-primary to-primary-400 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>

        {/* Step dots */}
        <div className="flex justify-between mt-2">
          {STEPS.map((s, i) => (
            <div
              key={i}
              className={[
                'w-2 h-2 rounded-full transition-all duration-300',
                i < step
                  ? 'bg-primary'
                  : i === step
                  ? 'bg-primary scale-125'
                  : 'bg-gray-200',
              ].join(' ')}
            />
          ))}
        </div>
      </div>

      {/* Step content */}
      <div className="min-h-[380px] relative overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            {step === 0 && (
              <Step1
                data={{
                  name: formData.name,
                  nationality: formData.nationality,
                  nativeLanguage: formData.nativeLanguage,
                  nationalitySearch: formData.nationalitySearch,
                }}
                onChange={updateField}
              />
            )}
            {step === 1 && (
              <Step2
                data={{
                  yearsInJapan: formData.yearsInJapan,
                  visaType: formData.visaType,
                  prefecture: formData.prefecture,
                }}
                onChange={updateField}
              />
            )}
            {step === 2 && (
              <Step3 answers={formData.uclaAnswers} onAnswer={updateUclaAnswer} />
            )}
            {step === 3 && (
              <Step4
                onJoin={toggleCommunity}
                joined={formData.joinedCommunities}
              />
            )}
            {step === 4 && (
              <Step5
                selectedPlan={formData.selectedPlan}
                onSelect={(id) => updateField('selectedPlan', id)}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation buttons */}
      <div className="flex gap-3 mt-6 pt-4 border-t border-gray-100">
        {step > 0 && (
          <button
            type="button"
            onClick={goBack}
            className="flex items-center gap-2 px-5 py-3 border-2 border-gray-200 text-dark rounded-xl text-sm font-medium hover:border-gray-300 hover:bg-gray-50 transition-all duration-200"
          >
            <ChevronLeft size={16} />
            {tCommon('back')}
          </button>
        )}

        {step < STEPS.length - 1 ? (
          <button
            type="button"
            onClick={goNext}
            disabled={!canProceed()}
            className="flex-1 flex items-center justify-center gap-2 py-3 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-600 active:scale-[0.98] transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {tCommon('next')}
            <ChevronRight size={16} />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleFinish}
            disabled={submitting}
            className="flex-1 flex items-center justify-center gap-2 py-3 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-600 active:scale-[0.98] transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-60"
          >
            {submitting ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                設定中...
              </>
            ) : (
              <>
                <Check size={16} />
                Belongを始める！
              </>
            )}
          </button>
        )}
      </div>

      {/* Skip */}
      {step < STEPS.length - 1 && (
        <p className="text-center mt-3">
          <button
            type="button"
            onClick={() => { setDirection(1); setStep((s) => s + 1); }}
            className="text-xs text-gray-400 hover:text-gray-600 transition-colors underline"
          >
            スキップ
          </button>
        </p>
      )}
    </div>
  );
}
