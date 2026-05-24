import { NextRequest, NextResponse } from "next/server";

const STRIPE_PAYMENT_LINK = "https://buy.stripe.com/test_8x2dR27EA8b26P6apXdZ600";

export async function POST(req: NextRequest) {
  return NextResponse.json({ url: STRIPE_PAYMENT_LINK });
}
