import { NextResponse } from "next/server";
import { getMockPlans, previewMockSubscription } from "@/lib/recurly-mocks";

export async function GET() {
  const plans = await getMockPlans();
  return NextResponse.json({ provider: "recurly-subscription-manager", plans });
}

export async function POST(request: Request) {
  const body = (await request.json()) as {
    accountCode?: string;
    planId?: string;
  };

  const preview = await previewMockSubscription(
    body.accountCode ?? "demo-account",
    body.planId ?? "starter",
  );

  return NextResponse.json(preview);
}
