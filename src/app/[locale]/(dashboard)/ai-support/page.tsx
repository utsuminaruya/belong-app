'use client';

import { useState, useRef, useEffect } from 'react';
import { useLocale } from 'next-intl';
import { Send, Plus, Bot, User, Globe, ChevronDown } from 'lucide-react';
import { useChat } from '@/hooks/useChat';
import { localeNames, locales, type Locale } from '@/lib/i18n';

const SUGGESTIONS = [
  '仕事のことで相談したい',
  '友達の作り方を教えて',
  'ビザの手続きについて知りたい',
  '日本語をもっと上手にしたい',
  '病院に行きたいけど不安',
  '寂しいと感じている',
];

interface Session {
  id: string;
  title: string;
  date: string;
}

const MOCK_SESSIONS: Session[] = [
  { id: '1', title: '仕事の相談', date: '3日前' },
  { id: '2', title: 'ビザについて', date: '1週間前' },
  { id: '3', title: '友達作りのコツ', date: '2週間前' },
];

const WELCOME_MESSAGE = `こんにちは！私はBelongのAIサポーター「ベロン」です🌿

日本での生活のこと、仕事のこと、言葉のこと、なんでも話しかけてください。
あなたの言葉で、一緒に解決していきましょう。

どんなことでお困りですか？`;

export default function AiSupportPage() {
  const locale = useLocale() as Locale;
  const [selectedLanguage, setSelectedLanguage] = useState<Locale>(locale);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [activeSession, setActiveSession] = useState<string>('new');
  const { messages, isLoading, error, sendMessage, clearMessages } = useChat(selectedLanguage);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async () => {
    const text = inputValue.trim();
    if (!text || isLoading) return;
    setInputValue('');
    await sendMessage(text);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleNewChat = () => {
    clearMessages();
    setActiveSession('new');
    inputRef.current?.focus();
  };

  const handleSuggestion = (text: string) => {
    setInputValue(text);
    inputRef.current?.focus();
  };

  return (
    <div className="h-[calc(100vh-4rem)] flex overflow-hidden bg-cream">
      {/* Left panel - Sessions */}
      <aside className="hidden md:flex md:flex-col w-64 bg-white border-r border-gray-100 shrink-0">
        <div className="p-4 border-b border-gray-100">
          <button
            onClick={handleNewChat}
            className="w-full flex items-center justify-center gap-2 bg-primary text-white px-4 py-2.5 rounded-xl font-medium hover:bg-primary-600 transition-colors"
          >
            <Plus size={16} />
            新しいチャット
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          <p className="text-xs text-gray-400 px-2 py-1 font-medium uppercase tracking-wide">
            最近の会話
          </p>
          {MOCK_SESSIONS.map((session) => (
            <button
              key={session.id}
              onClick={() => setActiveSession(session.id)}
              className={`w-full text-left px-3 py-2.5 rounded-xl text-sm transition-colors ${
                activeSession === session.id
                  ? 'bg-primary/10 text-primary font-medium'
                  : 'hover:bg-gray-50 text-gray-700'
              }`}
            >
              <div className="font-medium truncate">{session.title}</div>
              <div className="text-xs text-gray-400 mt-0.5">{session.date}</div>
            </button>
          ))}
        </div>

        {/* Language selector */}
        <div className="p-4 border-t border-gray-100">
          <div className="relative">
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl border border-gray-200 text-sm hover:border-primary/50 transition-colors"
            >
              <div className="flex items-center gap-2">
                <Globe size={14} className="text-primary" />
                <span>{localeNames[selectedLanguage]}</span>
              </div>
              <ChevronDown size={14} className="text-gray-400" />
            </button>
            {langDropdownOpen && (
              <div className="absolute bottom-full left-0 right-0 mb-1 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-10">
                {locales.map((loc) => (
                  <button
                    key={loc}
                    onClick={() => {
                      setSelectedLanguage(loc);
                      setLangDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-50 transition-colors ${
                      selectedLanguage === loc ? 'text-primary font-medium' : 'text-gray-700'
                    }`}
                  >
                    {localeNames[loc]}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main chat area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Chat header */}
        <div className="flex items-center gap-3 px-6 py-4 bg-white border-b border-gray-100 shrink-0">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
            <Bot size={20} className="text-white" />
          </div>
          <div>
            <h2 className="font-semibold text-dark">ベロン（AI サポーター）</h2>
            <p className="text-xs text-green-500 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
              いつでもここにいます
            </p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
          {/* Welcome message */}
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0 mt-0.5">
              <Bot size={16} className="text-white" />
            </div>
            <div className="max-w-[75%] bg-white rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
              <p className="text-sm text-dark whitespace-pre-line">{WELCOME_MESSAGE}</p>
            </div>
          </div>

          {/* Suggestion chips */}
          {messages.length === 0 && (
            <div className="pl-11">
              <p className="text-xs text-gray-400 mb-2">よくある相談内容：</p>
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => handleSuggestion(s)}
                    className="text-xs bg-primary/10 text-primary px-3 py-1.5 rounded-full hover:bg-primary/20 transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Chat messages */}
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                  msg.role === 'user' ? 'bg-secondary' : 'bg-primary'
                }`}
              >
                {msg.role === 'user' ? (
                  <User size={16} className="text-white" />
                ) : (
                  <Bot size={16} className="text-white" />
                )}
              </div>
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-3 shadow-sm ${
                  msg.role === 'user'
                    ? 'bg-secondary text-white rounded-tr-sm'
                    : 'bg-white text-dark rounded-tl-sm'
                }`}
              >
                <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                <p className={`text-xs mt-1 ${msg.role === 'user' ? 'text-white/60' : 'text-gray-400'}`}>
                  {msg.createdAt.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}

          {/* Loading dots */}
          {isLoading && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0">
                <Bot size={16} className="text-white" />
              </div>
              <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
                <div className="flex gap-1 items-center h-5">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="w-2 h-2 rounded-full bg-primary/40 animate-bounce"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="text-center text-sm text-red-500 bg-red-50 rounded-xl px-4 py-2">
              {error}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input bar */}
        <div className="shrink-0 px-4 py-4 bg-white border-t border-gray-100">
          <div className="flex items-end gap-3 max-w-3xl mx-auto">
            <textarea
              ref={inputRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="なんでも話しかけてください..."
              rows={1}
              className="flex-1 resize-none rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all max-h-32"
              style={{ minHeight: '48px' }}
            />
            <button
              onClick={handleSend}
              disabled={!inputValue.trim() || isLoading}
              className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center hover:bg-primary-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
            >
              <Send size={18} className="text-white" />
            </button>
          </div>
          <p className="text-center text-xs text-gray-400 mt-2">
            AIの回答は参考情報です。深刻な問題は専門家にご相談ください。
          </p>
        </div>
      </div>
    </div>
  );
}
