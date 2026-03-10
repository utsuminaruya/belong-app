import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Belong - あなたの居場所',
  description: '外国人労働者のための居場所の定額サービス',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
