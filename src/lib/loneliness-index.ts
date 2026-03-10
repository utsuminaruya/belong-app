// UCLA Loneliness Scale short version (8 questions)
// Each answer: 1 (Never) to 5 (Always)
// Score range: 8-40, normalized to 0-100

export interface LonelinessAnswer {
  questionId: number;
  score: number; // 1-5
}

export function calculateLonelinessScore(answers: LonelinessAnswer[]): number {
  if (answers.length === 0) return 0;

  const totalScore = answers.reduce((sum, a) => sum + a.score, 0);
  const maxScore = answers.length * 5;
  const minScore = answers.length;

  // Normalize to 0-100
  const normalized = ((totalScore - minScore) / (maxScore - minScore)) * 100;
  return Math.round(normalized);
}

export function getLonelinessLevel(score: number): 'low' | 'medium' | 'high' {
  if (score <= 33) return 'low';
  if (score <= 66) return 'medium';
  return 'high';
}

// 5-question quick diagnosis for landing page
export const QUICK_DIAGNOSIS_QUESTIONS = [
  { id: 1, key: 'question1' },
  { id: 2, key: 'question2' },
  { id: 3, key: 'question3' },
  { id: 4, key: 'question4' },
  { id: 5, key: 'question5' },
] as const;

// 8-question full assessment for onboarding
export const FULL_ASSESSMENT_QUESTIONS = [
  { id: 1, key: 'q1' },
  { id: 2, key: 'q2' },
  { id: 3, key: 'q3' },
  { id: 4, key: 'q4' },
  { id: 5, key: 'q5' },
  { id: 6, key: 'q6' },
  { id: 7, key: 'q7' },
  { id: 8, key: 'q8' },
] as const;

export const ANSWER_OPTIONS = [
  { value: 1, key: 'never' },
  { value: 2, key: 'rarely' },
  { value: 3, key: 'sometimes' },
  { value: 4, key: 'often' },
  { value: 5, key: 'always' },
] as const;
