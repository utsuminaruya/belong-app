import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = req.headers.get('stripe-signature')!;

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  switch (event.type) {
    case 'checkout.session.completed': {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const session = event.data.object as any;
      const { userId, planName } = session.metadata;

      await prisma.user.update({
        where: { id: userId },
        data: {
          subscriptionTier: planName,
          stripeCustomerId: session.customer,
          stripeSubId: session.subscription,
        },
      });
      break;
    }
    case 'customer.subscription.deleted': {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const subscription = event.data.object as any;
      await prisma.user.updateMany({
        where: { stripeSubId: subscription.id },
        data: { subscriptionTier: 'FREE', stripeSubId: null },
      });
      break;
    }
  }

  return NextResponse.json({ received: true });
}
