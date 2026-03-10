export type SubscriptionTier = 'FREE' | 'BASIC' | 'STANDARD' | 'PREMIUM';
export type CommunityType = 'NATIONALITY' | 'INDUSTRY' | 'HOBBY' | 'LANGUAGE' | 'SUPPORT' | 'REGIONAL';
export type EventType = 'NETWORKING' | 'WORKSHOP' | 'CULTURAL' | 'SUPPORT' | 'SPORTS' | 'ONLINE';
export type EventFormat = 'ONLINE' | 'OFFLINE' | 'HYBRID';

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  nationality: string;
  nativeLanguage: string;
  japaneseLevel?: string;
  prefecture?: string;
  avatarUrl?: string;
  subscriptionTier: SubscriptionTier;
  lonelinessScore?: number;
}

export interface CommunityCard {
  id: string;
  name: string;
  nameJa?: string;
  description: string;
  type: CommunityType;
  memberCount: number;
  iconUrl?: string;
  bannerUrl?: string;
}

export interface EventCard {
  id: string;
  title: string;
  titleJa?: string;
  description: string;
  type: EventType;
  format: EventFormat;
  date: string;
  location?: string;
  onlineUrl?: string;
  maxAttendees?: number;
  currentAttendees: number;
  imageUrl?: string;
  fee: number;
  language: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: string;
}

export interface DiagnosisResult {
  score: number;
  level: 'low' | 'medium' | 'high';
}
