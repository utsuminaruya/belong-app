import Stripe from 'stripe';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_placeholder_build_only', {
  apiVersion: '2026-02-25.clover' as const,
});

export const PLANS = {
  FREE: {
    name: 'FREE',
    price: 0,
    priceId: null,
    features: {
      communityAccess: 1,
      aiChatPerDay: 3,
      eventAccess: false,
      careerSupport: false,
      prioritySupport: false,
    },
  },
  BASIC: {
    name: 'BASIC',
    price: 3000,
    priceId: process.env.STRIPE_BASIC_PRICE_ID,
    features: {
      communityAccess: 5,
      aiChatPerDay: 20,
      eventAccess: true,
      careerSupport: false,
      prioritySupport: false,
    },
  },
  STANDARD: {
    name: 'STANDARD',
    price: 4000,
    priceId: process.env.STRIPE_STANDARD_PRICE_ID,
    features: {
      communityAccess: -1, // unlimited
      aiChatPerDay: -1,
      eventAccess: true,
      careerSupport: true,
      prioritySupport: false,
    },
  },
  PREMIUM: {
    name: 'PREMIUM',
    price: 5000,
    priceId: process.env.STRIPE_PREMIUM_PRICE_ID,
    features: {
      communityAccess: -1,
      aiChatPerDay: -1,
      eventAccess: true,
      careerSupport: true,
      prioritySupport: true,
    },
  },
} as const;

export type PlanName = keyof typeof PLANS;
