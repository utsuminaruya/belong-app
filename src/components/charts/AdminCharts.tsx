'use client';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type TooltipFormatter = (value: any, name: any) => [string, string];

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const COLORS = [
  '#2D6A4F',
  '#F4845F',
  '#FFD166',
  '#40916C',
  '#74C292',
  '#1B4332',
  '#B7E4C7',
  '#D8F3DC',
];

export function UserGrowthChart() {
  const data = [
    { month: '10月', users: 1820 },
    { month: '11月', users: 2100 },
    { month: '12月', users: 2340 },
    { month: '1月', users: 2560 },
    { month: '2月', users: 2710 },
    { month: '3月', users: 2847 },
  ];

  return (
    <ResponsiveContainer width="100%" height={250}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis dataKey="month" tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} />
        <Tooltip
          contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }}
          formatter={((value: number) => [value.toLocaleString(), 'ユーザー数']) as TooltipFormatter}
        />
        <Line
          type="monotone"
          dataKey="users"
          stroke="#2D6A4F"
          strokeWidth={2}
          dot={{ fill: '#2D6A4F', r: 4 }}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function RevenueChart() {
  const data = [
    { plan: 'BASIC', revenue: 135000 },
    { plan: 'STANDARD', revenue: 152000 },
    { plan: 'PREMIUM', revenue: 110000 },
  ];

  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis dataKey="plan" tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `¥${(v / 1000).toFixed(0)}k`} />
        <Tooltip
          contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }}
          formatter={((value: number) => [`¥${value.toLocaleString()}`, '収益']) as TooltipFormatter}
        />
        <Bar dataKey="revenue" fill="#F4845F" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function NationalityChart() {
  const data = [
    { name: 'ベトナム', value: 32 },
    { name: '中国', value: 24 },
    { name: 'フィリピン', value: 14 },
    { name: 'ネパール', value: 8 },
    { name: 'インドネシア', value: 7 },
    { name: 'ミャンマー', value: 6 },
    { name: 'ブラジル', value: 5 },
    { name: 'その他', value: 4 },
  ];

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const renderLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, name, value }: any) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 1.4;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    if (value < 6) return null;

    return (
      <text
        x={x}
        y={y}
        fill="#374151"
        textAnchor={x > cx ? 'start' : 'end'}
        dominantBaseline="central"
        fontSize={11}
      >
        {`${name} ${value}%`}
      </text>
    );
  };

  return (
    <ResponsiveContainer width="100%" height={250}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={80}
          dataKey="value"
          labelLine={false}
          label={renderLabel}
        >
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }}
          formatter={((value: number) => [`${value}%`, '割合']) as TooltipFormatter}
        />
        <Legend
          iconType="circle"
          iconSize={8}
          formatter={(value) => <span style={{ fontSize: 11 }}>{value}</span>}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function LonelinessChart() {
  const data = [
    { month: '10月', score: 71.2 },
    { month: '11月', score: 68.5 },
    { month: '12月', score: 66.8 },
    { month: '1月', score: 65.1 },
    { month: '2月', score: 63.7 },
    { month: '3月', score: 62.4 },
  ];

  return (
    <ResponsiveContainer width="100%" height={250}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis dataKey="month" tick={{ fontSize: 12 }} />
        <YAxis domain={[55, 75]} tick={{ fontSize: 12 }} />
        <Tooltip
          contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }}
          formatter={((value: number) => [value.toFixed(1), '孤独度スコア']) as TooltipFormatter}
        />
        <Line
          type="monotone"
          dataKey="score"
          stroke="#FFD166"
          strokeWidth={2}
          dot={{ fill: '#FFD166', r: 4 }}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
