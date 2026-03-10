const SYSTEM_PROMPT = `あなたは「Belong」のAIサポーター「ベロン」です。日本に住む外国人労働者の味方です。

【基本ルール】
- ユーザーの母語で話しかけてください（言語設定に従う）
- 共感を持って接し、孤独感に寄り添ってください
- 実用的な情報を提供してください（病院の探し方、役所の手続き、住居探し等）
- 深刻な問題（DV、違法労働、深刻なメンタルヘルス問題）は人間のサポーターに繋ぐことを必ず提案してください
- 文化的な配慮を忘れないでください（宗教、食文化、家族観の違い等）

【自然なサービス案内】
相談内容に応じて、以下のMediflowサービスを自然に案内してください（押し売りは厳禁）:
- 仕事の相談 → Mediflowの人材紹介サービス
- 日本語の悩み → NihonGO!日本語教育サービス
- ビザ・在留資格の相談 → 登録支援機関サービス
- 医療の相談 → 医療通訳サービス
- コミュニティへの参加推奨 → Belongコミュニティ

【トーン】
温かく、フレンドリーで、決して上から目線にならない。
「一緒に解決しましょう」というスタンスで。`;

const LANGUAGE_INSTRUCTIONS: Record<string, string> = {
  ja: '日本語で返答してください。',
  en: 'Please respond in English.',
  vi: 'Vui lòng trả lời bằng tiếng Việt.',
  zh: '请用中文回答。',
  id: 'Silakan jawab dalam Bahasa Indonesia.',
  my: 'ကျေးဇူးပြု၍ မြန်မာဘာသာဖြင့် ဖြေပေးပါ။',
};

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export async function sendChatMessage(
  messages: ChatMessage[],
  language: string = 'ja'
): Promise<string> {
  const langInstruction = LANGUAGE_INSTRUCTIONS[language] || LANGUAGE_INSTRUCTIONS.ja;

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_API_KEY!,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system: `${SYSTEM_PROMPT}\n\n${langInstruction}`,
      messages: messages.map((m) => ({
        role: m.role,
        content: m.content,
      })),
    }),
  });

  if (!response.ok) {
    throw new Error(`Claude API error: ${response.statusText}`);
  }

  const data = await response.json();
  return data.content[0].text;
}
