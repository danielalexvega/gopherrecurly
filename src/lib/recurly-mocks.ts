export type Plan = {
  id: string;
  name: string;
  monthlyPrice: number;
  seatsIncluded: number;
};

export type SubscriptionPreview = {
  accountCode: string;
  planId: string;
  trialDays: number;
  nextInvoiceTotal: number;
  currency: "USD";
};

export type EngageCampaign = {
  id: string;
  name: string;
  audience: string;
  status: "scheduled" | "active";
};

const plans: Plan[] = [
  { id: "starter", name: "Starter", monthlyPrice: 49, seatsIncluded: 5 },
  { id: "growth", name: "Growth", monthlyPrice: 129, seatsIncluded: 20 },
  { id: "scale", name: "Scale", monthlyPrice: 299, seatsIncluded: 75 },
];

export async function getMockPlans() {
  return plans;
}

export async function previewMockSubscription(
  accountCode: string,
  planId: string,
): Promise<SubscriptionPreview> {
  const selectedPlan = plans.find((plan) => plan.id === planId) ?? plans[0];

  return {
    accountCode,
    planId: selectedPlan.id,
    trialDays: 14,
    nextInvoiceTotal: selectedPlan.monthlyPrice,
    currency: "USD",
  };
}

export async function getMockEngageCampaigns(): Promise<EngageCampaign[]> {
  return [
    {
      id: "cmp-onboarding-01",
      name: "New Customer Onboarding",
      audience: "Customers in trial day 1-7",
      status: "active",
    },
    {
      id: "cmp-churn-save-01",
      name: "Failed Payment Rescue",
      audience: "Past-due subscribers",
      status: "scheduled",
    },
  ];
}
