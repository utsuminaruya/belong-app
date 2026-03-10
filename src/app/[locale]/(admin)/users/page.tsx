import { Search, Filter, Eye, RefreshCw, UserX, ChevronLeft, ChevronRight } from 'lucide-react';

type Plan = 'FREE' | 'BASIC' | 'STANDARD' | 'PREMIUM';
type Status = 'active' | 'inactive' | 'suspended';

interface MockUser {
  id: string;
  name: string;
  email: string;
  flag: string;
  nationality: string;
  plan: Plan;
  lonelinessScore: number;
  joinDate: string;
  lastActive: string;
  status: Status;
}

const mockUsers: MockUser[] = [
  {
    id: 'USR-2847',
    name: 'Nguyen Thi Lan',
    email: 'nguyen.lan@example.com',
    flag: '🇻🇳',
    nationality: 'ベトナム',
    plan: 'STANDARD',
    lonelinessScore: 58,
    joinDate: '2026-03-06',
    lastActive: '2026-03-06',
    status: 'active',
  },
  {
    id: 'USR-2846',
    name: 'Wang Fang',
    email: 'wang.fang@example.com',
    flag: '🇨🇳',
    nationality: '中国',
    plan: 'BASIC',
    lonelinessScore: 72,
    joinDate: '2026-03-06',
    lastActive: '2026-03-06',
    status: 'active',
  },
  {
    id: 'USR-2845',
    name: 'Maria Santos',
    email: 'maria.santos@example.com',
    flag: '🇵🇭',
    nationality: 'フィリピン',
    plan: 'FREE',
    lonelinessScore: 65,
    joinDate: '2026-03-05',
    lastActive: '2026-03-05',
    status: 'active',
  },
  {
    id: 'USR-2844',
    name: 'Raj Kumar',
    email: 'raj.kumar@example.com',
    flag: '🇳🇵',
    nationality: 'ネパール',
    plan: 'PREMIUM',
    lonelinessScore: 45,
    joinDate: '2026-03-05',
    lastActive: '2026-03-06',
    status: 'active',
  },
  {
    id: 'USR-2843',
    name: 'Budi Santoso',
    email: 'budi.santoso@example.com',
    flag: '🇮🇩',
    nationality: 'インドネシア',
    plan: 'STANDARD',
    lonelinessScore: 61,
    joinDate: '2026-03-04',
    lastActive: '2026-03-05',
    status: 'active',
  },
  {
    id: 'USR-2842',
    name: 'Tran Van Duc',
    email: 'tran.duc@example.com',
    flag: '🇻🇳',
    nationality: 'ベトナム',
    plan: 'BASIC',
    lonelinessScore: 78,
    joinDate: '2026-03-03',
    lastActive: '2026-03-04',
    status: 'active',
  },
  {
    id: 'USR-2841',
    name: 'Zaw Min Tun',
    email: 'zaw.min@example.com',
    flag: '🇲🇲',
    nationality: 'ミャンマー',
    plan: 'FREE',
    lonelinessScore: 83,
    joinDate: '2026-03-02',
    lastActive: '2026-03-02',
    status: 'inactive',
  },
  {
    id: 'USR-2840',
    name: 'Li Jing',
    email: 'li.jing@example.com',
    flag: '🇨🇳',
    nationality: '中国',
    plan: 'PREMIUM',
    lonelinessScore: 39,
    joinDate: '2026-03-01',
    lastActive: '2026-03-06',
    status: 'active',
  },
  {
    id: 'USR-2839',
    name: 'Ana Oliveira',
    email: 'ana.oliveira@example.com',
    flag: '🇧🇷',
    nationality: 'ブラジル',
    plan: 'STANDARD',
    lonelinessScore: 55,
    joinDate: '2026-02-28',
    lastActive: '2026-03-05',
    status: 'active',
  },
  {
    id: 'USR-2838',
    name: 'Pham Thi Hong',
    email: 'pham.hong@example.com',
    flag: '🇻🇳',
    nationality: 'ベトナム',
    plan: 'BASIC',
    lonelinessScore: 69,
    joinDate: '2026-02-27',
    lastActive: '2026-03-01',
    status: 'suspended',
  },
];

const planBadgeStyle: Record<Plan, string> = {
  FREE: 'bg-gray-100 text-gray-600',
  BASIC: 'bg-primary-50 text-primary-700',
  STANDARD: 'bg-secondary-50 text-secondary-700',
  PREMIUM: 'bg-accent-100 text-yellow-700',
};

const statusBadgeStyle: Record<Status, string> = {
  active: 'bg-green-50 text-green-700',
  inactive: 'bg-gray-100 text-gray-500',
  suspended: 'bg-red-50 text-red-600',
};

const statusLabel: Record<Status, string> = {
  active: 'アクティブ',
  inactive: '非アクティブ',
  suspended: '停止中',
};

function ScoreBadge({ score }: { score: number }) {
  let colorClass = 'text-green-600 bg-green-50';
  if (score >= 70) colorClass = 'text-red-600 bg-red-50';
  else if (score >= 55) colorClass = 'text-yellow-600 bg-yellow-50';

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold tabular-nums ${colorClass}`}
    >
      {score}
    </span>
  );
}

export default function AdminUsersPage() {
  return (
    <div className="p-6 space-y-5">
      {/* Page Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-dark">ユーザー管理</h1>
          <p className="text-sm text-gray-500 mt-0.5">登録ユーザーの確認・管理</p>
        </div>
        <div className="text-sm text-gray-500 bg-white border border-gray-200 px-3 py-1.5 rounded-lg">
          合計 <span className="font-bold text-dark">2,847</span> 件
        </div>
      </div>

      {/* Search + Filter Bar */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="名前・メールで検索..."
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
            />
          </div>

          {/* Nationality Filter */}
          <div className="flex items-center gap-2">
            <Filter size={14} className="text-gray-400 shrink-0" />
            <select className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary bg-white text-gray-600">
              <option value="ALL">国籍：全て</option>
              <option value="VN">ベトナム</option>
              <option value="CN">中国</option>
              <option value="PH">フィリピン</option>
              <option value="NP">ネパール</option>
              <option value="ID">インドネシア</option>
              <option value="MM">ミャンマー</option>
              <option value="BR">ブラジル</option>
            </select>

            {/* Plan Filter */}
            <select className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary bg-white text-gray-600">
              <option value="ALL">プラン：全て</option>
              <option value="FREE">FREE</option>
              <option value="BASIC">BASIC</option>
              <option value="STANDARD">STANDARD</option>
              <option value="PREMIUM">PREMIUM</option>
            </select>

            {/* Status Filter */}
            <select className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary bg-white text-gray-600">
              <option value="ALL">状態：全て</option>
              <option value="active">アクティブ</option>
              <option value="inactive">非アクティブ</option>
              <option value="suspended">停止中</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px]">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  ID
                </th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  名前
                </th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  国籍
                </th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  プラン
                </th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  孤独度
                </th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  状態
                </th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  登録日
                </th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  最終アクティブ
                </th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  操作
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {mockUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50/70 transition-colors">
                  <td className="px-5 py-3.5">
                    <span className="text-xs text-gray-400 font-mono">{user.id}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div>
                      <p className="text-sm font-medium text-dark">{user.name}</p>
                      <p className="text-xs text-gray-400">{user.email}</p>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-1.5">
                      <span className="text-base leading-none">{user.flag}</span>
                      <span className="text-sm text-gray-600">{user.nationality}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={[
                        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
                        planBadgeStyle[user.plan],
                      ].join(' ')}
                    >
                      {user.plan}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <ScoreBadge score={user.lonelinessScore} />
                  </td>
                  <td className="px-5 py-3.5">
                    <span
                      className={[
                        'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium',
                        statusBadgeStyle[user.status],
                      ].join(' ')}
                    >
                      <span
                        className={[
                          'w-1.5 h-1.5 rounded-full',
                          user.status === 'active'
                            ? 'bg-green-500'
                            : user.status === 'inactive'
                              ? 'bg-gray-400'
                              : 'bg-red-500',
                        ].join(' ')}
                      />
                      {statusLabel[user.status]}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-gray-500 tabular-nums">
                    {user.joinDate}
                  </td>
                  <td className="px-5 py-3.5 text-sm text-gray-500 tabular-nums">
                    {user.lastActive}
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-1.5">
                      {/* View Profile */}
                      <button
                        title="プロフィール表示"
                        className="p-1.5 rounded-lg hover:bg-primary-50 text-gray-400 hover:text-primary transition-colors"
                      >
                        <Eye size={14} />
                      </button>
                      {/* Change Plan */}
                      <button
                        title="プラン変更"
                        className="p-1.5 rounded-lg hover:bg-secondary-50 text-gray-400 hover:text-secondary transition-colors"
                      >
                        <RefreshCw size={14} />
                      </button>
                      {/* Deactivate */}
                      <button
                        title="アカウント停止"
                        className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <UserX size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-5 py-4 border-t border-gray-100 flex items-center justify-between">
          <p className="text-sm text-gray-500">
            <span className="font-medium text-dark">1–10</span>
            {' '}件 / 全{' '}
            <span className="font-medium text-dark">2,847</span>
            {' '}件
          </p>
          <div className="flex items-center gap-1">
            <button
              className="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-500 border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              disabled
            >
              <ChevronLeft size={14} />
              前へ
            </button>
            <div className="flex items-center gap-0.5 mx-1">
              {[1, 2, 3, '...', 285].map((page, i) => (
                <button
                  key={i}
                  className={[
                    'w-8 h-8 text-xs rounded-lg transition-colors',
                    page === 1
                      ? 'bg-primary text-white font-medium'
                      : 'text-gray-500 hover:bg-gray-100',
                  ].join(' ')}
                >
                  {page}
                </button>
              ))}
            </div>
            <button className="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-500 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              次へ
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
