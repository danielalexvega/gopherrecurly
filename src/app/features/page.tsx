const features = [
  {
    title: "Subscription Operations",
    description:
      "Model plans, manage trials, and automate account-level changes through Recurly Subscription Manager workflows.",
  },
  {
    title: "Revenue Insights",
    description:
      "Track MRR movement, trial conversion, and expansion opportunities from a single workspace.",
  },
  {
    title: "Lifecycle Engagement",
    description:
      "Run onboarding, win-back, and payment-recovery campaigns powered by Recurly Engage audience segments.",
  },
];

export default function FeaturesPage() {
  return (
    <div className="w-full space-y-8">
      <h1 className="text-3xl font-semibold tracking-tight">Features</h1>
      <div className="grid gap-4 md:grid-cols-3">
        {features.map((feature) => (
          <article
            key={feature.title}
            className="rounded-xl border border-slate-800 bg-slate-900/40 p-5"
          >
            <h2 className="text-lg font-semibold">{feature.title}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              {feature.description}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
