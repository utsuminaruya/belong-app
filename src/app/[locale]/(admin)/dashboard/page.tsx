import {
  Users,
  Activity,
  TrendingUp,
  Heart,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import {
  UserGrowthChart,
  RevenueChart,
  NationalityChart,
  LonelinessChart,
} from '@/components/charts/AdminCharts';

// Mock recent registrations data
const recentUsers = [
  {
    id: 'USR-2847',
    name: 'Nguyen Thi Lan',
    flag: '🇻🇳',
    nationality: 'ベトナム',
    plan: 'STANDARD',
    date: '2026-03-06',
  },
  {
    id: 'USR-2846',
    name: 'Wang Fang',
    flag: '🇨🇳',
    nationality: '中国',
    plan: 'BASIC',
    date: '2026-03-06',
  },
  {
    id: 'USR-2845',
    name: 'Maria Santos',
    flag: '🇵🇭',
    nationality: 'フィリピン',
    plan: 'FREE',
    date: '2026-03-05',
  },
  {
    id: 'USR-2844',
    name: 'Raj Kumar',
    flag: '🇳🇵',
    nationality: 'ネパール',
    plan: 'PREMIUM',
    date: '2026-03-05',
  },
  {
    id: 'USR-2843',
    name: 'Budi Santoso',
    flag: '🇮🇩',
    nationality: 'インドネシア',
    plan: 'STANDARD',
    date: '2026-03-04',
  },
];

const planBadgeStyle: Record<string, string> = {
  FREE: 'bg-gray-100 text-gray-600',
  BASIC: 'bg-primary-50 text-primary-700',
  STANDARD: 'bg-secondary-50 text-secondary-700',
  PREMIUM: 'bg-accent-100 text-yellow-700',
};

export default function AdminDashboardPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold text-dark">ダッシュボード</h1>
        <p className="text-sm text-gray-500 mt-0.5">Belong サービス全体の概況</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* Total Users */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                総ユーザー数
              </p>
              <p className="text-3xl font-bold text-dark mt-1">2,847</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center shrink-0">
              <Users size={20} className="text-primary" />
            </div>
          </div>
          <div className="flex items-center gap-1 mt-3">
            <ArrowUpRight size={14} className="text-green-500" />
            <span className="text-xs font-medium text-green-600">+12%</span>
            <span className="text-xs text-gray-400 ml-0.5">先月比</span>
          </div>
        </div>

        {/* Monthly Active Users */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                月間アクティブ
              </p>
              <p className="text-3xl font-bold text-dark mt-1">1,234</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-secondary-50 flex items-center justify-center shrink-0">
              <Activity size={20} className="text-secondary" />
            </div>
          </div>
          <div className="flex items-center gap-1 mt-3">
            <ArrowUpRight size={14} className="text-green-500" />
            <span className="text-xs font-medium text-green-600">+8%</span>
            <span className="text-xs text-gray-400 ml-0.5">先月比</span>
          </div>
        </div>

        {/* Monthly Revenue */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                月間収益
              </p>
              <p className="text-3xl font-bold text-dark mt-1">
                ¥3.28<span className="text-xl font-semibold">M</span>
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-accent-100 flex items-center justify-center shrink-0">
              <TrendingUp size={20} className="text-yellow-600" />
            </div>
          </div>
          <div className="flex items-center gap-1 mt-3">
            <ArrowUpRight size={14} className="text-green-500" />
            <span className="text-xs font-medium text-green-600">+23%</span>
            <span className="text-xs text-gray-400 ml-0.5">先月比</span>
          </div>
        </div>

        {/* Loneliness Score Average */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                孤独度スコア平均
              </p>
              <p className="text-3xl font-bold text-dark mt-1">62.4</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center shrink-0">
              <Heart size={20} className="text-green-600" />
            </div>
          </div>
          <div className="flex items-center gap-1 mt-3">
            <ArrowDownRight size={14} className="text-green-500" />
            <span className="text-xs font-medium text-green-600">-3.2 pts</span>
            <span className="text-xs text-gray-400 ml-0.5">先月比（改善）</span>
          </div>
        </div>
      </div>

      {/* Charts - Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* User Growth Chart */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="text-sm font-semibold text-dark mb-4">ユーザー数推移（過去6ヶ月）</h2>
          <UserGrowthChart />
        </div>

        {/* Revenue by Plan */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="text-sm font-semibold text-dark mb-4">プラン別収益</h2>
          <RevenueChart />
        </div>
      </div>

      {/* Charts - Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Nationality Distribution */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="text-sm font-semibold text-dark mb-4">国籍分布</h2>
          <NationalityChart />
        </div>

        {/* Loneliness Score Trend */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h2 className="text-sm font-semibold text-dark mb-1">孤独度スコア推移</h2>
          <p className="text-xs text-gray-400 mb-4">スコアが下がるほど改善</p>
          <LonelinessChart />
        </div>
      </div>

      {/* Recent Registrations Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="text-sm font-semibold text-dark">最近の登録ユーザー</h2>
          <p className="text-xs text-gray-400 mt-0.5">直近5件</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-50">
                <th className="text-left px-5 py-3 text-xs font-medium text-gray-400 uppercase tracking-wider">
                  ID
                </th>
                <th className="text-left px-5 py-3 text-xs font-medium text-gray-400 uppercase tracking-wider">
                  ユーザー名
                </th>
                <th className="text-left px-5 py-3 text-xs font-medium text-gray-400 uppercase tracking-wider">
                  国籍
                </th>
                <th className="text-left px-5 py-3 text-xs font-medium text-gray-400 uppercase tracking-wider">
                  プラン
                </th>
                <th className="text-left px-5 py-3 text-xs font-medium text-gray-400 uppercase tracking-wider">
                  登録日
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {recentUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3.5 text-xs text-gray-400 font-mono">{user.id}</td>
                  <td className="px-5 py-3.5">
                    <span className="text-sm font-medium text-dark">{user.name}</span>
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
                        planBadgeStyle[user.plan] ?? 'bg-gray-100 text-gray-600',
                      ].join(' ')}
                    >
                      {user.plan}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-gray-500">{user.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
