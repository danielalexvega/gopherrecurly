"use client";

import { useState } from "react";

type SubscriptionResponse = {
  accountCode: string;
  planId: string;
  trialDays: number;
  nextInvoiceTotal: number;
  currency: string;
};

type Campaign = {
  id: string;
  name: string;
  audience: string;
  status: string;
};

export default function DashboardPage() {
  const [subscription, setSubscription] = useState<SubscriptionResponse | null>(
    null,
  );
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);

  const loadSubscriptionPreview = async () => {
    const response = await fetch("/api/recurly/subscription-manager", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ accountCode: "acme-001", planId: "growth" }),
    });
    const data = (await response.json()) as SubscriptionResponse;
    setSubscription(data);
  };

  const loadCampaigns = async () => {
    const response = await fetch("/api/recurly/engage");
    const data = (await response.json()) as { campaigns: Campaign[] };
    setCampaigns(data.campaigns);
  };

  return (
    <div className="w-full space-y-8">
      <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
      <p className="text-slate-300">
        Mock integration surface for Recurly Subscription Manager and Recurly
        Engage.
      </p>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={loadSubscriptionPreview}
          className="rounded-md bg-emerald-400 px-4 py-2 text-sm font-medium text-slate-950 hover:bg-emerald-300"
        >
          Preview Subscription (Mock)
        </button>
        <button
          onClick={loadCampaigns}
          className="rounded-md border border-slate-700 px-4 py-2 text-sm text-slate-100 hover:bg-slate-900"
        >
          Load Engage Campaigns (Mock)
        </button>
      </div>

      {subscription && (
        <section className="rounded-xl border border-slate-800 bg-slate-900/40 p-5">
          <h2 className="text-lg font-semibold">Subscription Manager Response</h2>
          <p className="mt-2 text-sm text-slate-300">
            Account <code>{subscription.accountCode}</code> to{" "}
            <code>{subscription.planId}</code> plan, trial{" "}
            {subscription.trialDays} days, next invoice{" "}
            {subscription.currency} {subscription.nextInvoiceTotal}.
          </p>
        </section>
      )}

      {campaigns.length > 0 && (
        <section className="rounded-xl border border-slate-800 bg-slate-900/40 p-5">
          <h2 className="text-lg font-semibold">Recurly Engage Campaigns</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            {campaigns.map((campaign) => (
              <li key={campaign.id}>
                {campaign.name} - {campaign.audience} ({campaign.status})
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
