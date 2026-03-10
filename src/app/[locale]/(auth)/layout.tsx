import React from 'react';
import Link from 'next/link';
import { TreePine } from 'lucide-react';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center px-4 py-12 overflow-hidden">
      {/* Gradient background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            'linear-gradient(135deg, #2D6A4F 0%, #40916C 30%, #1B4332 60%, #2D6A4F 100%)',
        }}
      />

      {/* Decorative circles */}
      <div className="absolute top-[-80px] right-[-80px] w-96 h-96 rounded-full bg-white/5 z-0" />
      <div className="absolute bottom-[-60px] left-[-60px] w-80 h-80 rounded-full bg-white/5 z-0" />
      <div className="absolute top-1/2 left-[-40px] w-48 h-48 rounded-full bg-secondary/10 z-0" />

      {/* Dot pattern overlay */}
      <div
        className="absolute inset-0 z-0 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }}
      />

      {/* Logo at top */}
      <div className="relative z-10 mb-8">
        <Link
          href="/"
          className="flex items-center gap-2 group"
        >
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200">
            <TreePine size={22} className="text-primary" strokeWidth={1.5} />
          </div>
          <span className="text-3xl font-display font-bold text-white drop-shadow-md">
            Belong
          </span>
        </Link>
        <p className="text-center text-white/70 text-sm mt-1">
          ひとりじゃない、ここが居場所
        </p>
      </div>

      {/* Card */}
      <div className="relative z-10 w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {children}
        </div>
      </div>

      {/* Bottom note */}
      <p className="relative z-10 mt-6 text-white/50 text-xs text-center">
        &copy; {new Date().getFullYear()} Belong株式会社
      </p>
    </div>
  );
}
