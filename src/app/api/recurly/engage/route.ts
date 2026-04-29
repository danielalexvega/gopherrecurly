import { NextResponse } from "next/server";
import { getMockEngageCampaigns } from "@/lib/recurly-mocks";

export async function GET() {
  const campaigns = await getMockEngageCampaigns();
  return NextResponse.json({ provider: "recurly-engage", campaigns });
}
