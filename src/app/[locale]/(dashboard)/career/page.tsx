'use client';

import { useState } from 'react';
import { Briefcase, MapPin, Clock, Upload, Check, Star, ExternalLink, Plus, X } from 'lucide-react';

const JOB_LISTINGS = [
  {
    id: '1',
    title: '工場スタッフ（組立・検査）',
    company: '株式会社タカハシ製造',
    location: '埼玉県川口市',
    wage: '¥1,200/h',
    type: '派遣',
    languages: ['ベトナム語対応', 'N3以上'],
    tags: ['週5日', '交通費支給', '寮あり'],
    badge: '急募',
    badgeColor: 'bg-red-500',
  },
  {
    id: '2',
    title: '介護スタッフ（特別養護老人ホーム）',
    company: '社会福祉法人さくら会',
    location: '東京都江戸川区',
    wage: '¥1,400/h',
    type: '正社員',
    languages: ['外国人歓迎', 'N3以上'],
    tags: ['週休2日', '研修充実', '資格支援'],
    badge: '正社員',
    badgeColor: 'bg-primary',
  },
  {
    id: '3',
    title: '物流・倉庫スタッフ',
    company: 'ロジスティクスジャパン株式会社',
    location: '神奈川県横浜市',
    wage: '¥1,300/h',
    type: 'パート',
    languages: ['日本語N3以上'],
    tags: ['シフト制', '深夜手当あり', '交通費全額'],
    badge: '人気',
    badgeColor: 'bg-accent text-dark',
  },
];

const SKILLS_OPTIONS = [
  'フォークリフト', '溶接', '縫製', '清掃', '介護',
  '調理', 'PC操作', '英語', '中国語', 'ベトナム語',
  '運転免許（普通）', '運転免許（大型）',
];

export default function CareerPage() {
  const [skills, setSkills] = useState<string[]>(['介護', 'PC操作']);
  const [isOpen, setIsOpen] = useState(true);
  const [desiredJob, setDesiredJob] = useState('');
  const [currentJob, setCurrentJob] = useState('');
  const [saved, setSaved] = useState(false);

  const toggleSkill = (skill: string) => {
    setSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-dark flex items-center gap-2">
          <Briefcase className="text-primary" size={24} />
          キャリアサポート
        </h1>
        <p className="text-gray-500 mt-1 text-sm">
          あなたのスキルと希望をもとに、最適なお仕事をご紹介します
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Career Profile Form */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="font-semibold text-dark mb-4">キャリアプロフィール</h2>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">
                  現在のお仕事
                </label>
                <input
                  value={currentJob}
                  onChange={(e) => setCurrentJob(e.target.value)}
                  placeholder="例：工場スタッフ"
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">
                  希望するお仕事
                </label>
                <input
                  value={desiredJob}
                  onChange={(e) => setDesiredJob(e.target.value)}
                  placeholder="例：介護スタッフ"
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 block mb-2">
                  スキル・資格
                </label>
                <div className="flex flex-wrap gap-2">
                  {SKILLS_OPTIONS.map((skill) => (
                    <button
                      key={skill}
                      onClick={() => toggleSkill(skill)}
                      className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                        skills.includes(skill)
                          ? 'bg-primary text-white border-primary'
                          : 'bg-white text-gray-600 border-gray-200 hover:border-primary/50'
                      }`}
                    >
                      {skills.includes(skill) && <span className="mr-1">✓</span>}
                      {skill}
                    </button>
                  ))}
                </div>
              </div>

              {/* Open to offers toggle */}
              <div className="flex items-center justify-between py-3 border-t border-gray-100">
                <div>
                  <p className="text-sm font-medium text-dark">仕事を探しています</p>
                  <p className="text-xs text-gray-400">企業からスカウトを受け取ります</p>
                </div>
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className={`relative w-12 h-6 rounded-full transition-colors ${
                    isOpen ? 'bg-primary' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                      isOpen ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Resume upload */}
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-2">
                  履歴書・職務経歴書
                </label>
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center hover:border-primary/50 transition-colors cursor-pointer">
                  <Upload size={20} className="mx-auto text-gray-400 mb-2" />
                  <p className="text-xs text-gray-500">
                    クリックまたはドラッグでアップロード
                  </p>
                  <p className="text-xs text-gray-400 mt-1">PDF / Word (最大10MB)</p>
                </div>
              </div>

              <button
                onClick={handleSave}
                className={`w-full py-2.5 rounded-xl font-medium text-sm transition-all ${
                  saved
                    ? 'bg-green-500 text-white'
                    : 'bg-primary text-white hover:bg-primary-600'
                }`}
              >
                {saved ? (
                  <span className="flex items-center justify-center gap-2">
                    <Check size={16} /> 保存しました
                  </span>
                ) : (
                  '保存する'
                )}
              </button>
            </div>
          </div>

          {/* Mediflow CTA */}
          <div className="bg-gradient-to-br from-primary to-primary-400 rounded-2xl p-5 text-white">
            <div className="flex items-center gap-2 mb-2">
              <Star size={16} className="text-accent" />
              <span className="text-xs font-medium text-accent">Mediflow提携サービス</span>
            </div>
            <h3 className="font-bold text-base mb-1">無料キャリア相談</h3>
            <p className="text-xs text-white/80 mb-4">
              専任のコンサルタントが、あなたに合ったお仕事を一緒に探します。日本語・母国語で対応可能。
            </p>
            <button className="w-full bg-white text-primary text-sm font-medium py-2 rounded-xl hover:bg-white/90 transition-colors flex items-center justify-center gap-2">
              無料相談を予約する
              <ExternalLink size={14} />
            </button>
          </div>
        </div>

        {/* Job Listings */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-dark">おすすめの求人</h2>
            <span className="text-xs text-gray-400">あなたのスキルに合わせて表示</span>
          </div>

          {JOB_LISTINGS.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span
                      className={`text-xs text-white px-2 py-0.5 rounded-full font-medium ${job.badgeColor}`}
                    >
                      {job.badge}
                    </span>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                      {job.type}
                    </span>
                  </div>
                  <h3 className="font-semibold text-dark">{job.title}</h3>
                  <p className="text-sm text-gray-500 mt-0.5">{job.company}</p>

                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-500 flex-wrap">
                    <span className="flex items-center gap-1">
                      <MapPin size={13} />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1 text-secondary font-semibold">
                      <Clock size={13} />
                      {job.wage}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {job.languages.map((lang) => (
                      <span
                        key={lang}
                        className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full"
                      >
                        {lang}
                      </span>
                    ))}
                    {job.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="shrink-0 flex flex-col gap-2">
                  <button className="bg-primary text-white text-sm px-4 py-2 rounded-xl font-medium hover:bg-primary-600 transition-colors whitespace-nowrap">
                    詳細を見る
                  </button>
                  <button className="border border-gray-200 text-gray-600 text-sm px-4 py-2 rounded-xl hover:border-primary/50 transition-colors whitespace-nowrap">
                    保存する
                  </button>
                </div>
              </div>
            </div>
          ))}

          <button className="w-full text-sm text-primary font-medium py-3 border border-primary/30 rounded-xl hover:bg-primary/5 transition-colors">
            もっと見る
          </button>
        </div>
      </div>
    </div>
  );
}
