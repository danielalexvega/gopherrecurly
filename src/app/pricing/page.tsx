import Link from "next/link";

const plans = [
  { name: "Starter", price: "$49", details: "Up to 5 seats, core automations" },
  { name: "Growth", price: "$129", details: "Up to 20 seats, advanced workflows" },
  { name: "Scale", price: "$299", details: "Up to 75 seats, premium support" },
];

export default function PricingPage() {
  return (
    <div className="w-full space-y-8">
      <h1 className="text-3xl font-semibold tracking-tight">Pricing</h1>
      <p className="max-w-2xl text-slate-300">
        Transparent monthly pricing for product, billing, and lifecycle teams.
        Checkout and billing actions are mocked for future Recurly integration.
      </p>

      <div className="grid gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <article
            key={plan.name}
            className="rounded-xl border border-slate-800 bg-slate-900/40 p-5"
          >
            <h2 className="text-xl font-semibold">{plan.name}</h2>
            <p className="mt-2 text-3xl font-bold">{plan.price}</p>
            <p className="mt-3 text-sm text-slate-300">{plan.details}</p>
            <Link
              href="/signup"
              className="mt-5 inline-block rounded-md bg-emerald-400 px-3 py-2 text-sm font-medium text-slate-950 hover:bg-emerald-300"
            >
              Choose {plan.name}
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
