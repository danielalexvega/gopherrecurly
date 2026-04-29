import Link from "next/link";

export default function Home() {
  return (
    <div className="flex w-full flex-col gap-12 py-12">
      <section className="max-w-3xl space-y-5">
        <p className="inline-block rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium uppercase tracking-wide text-emerald-300">
          Fictional SaaS Demo
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Grow revenue with one command center for subscription lifecycle.
        </h1>
        <p className="text-lg text-slate-300">
          Gopher combines product analytics, subscription workflows, and lifecycle
          campaigns with mocked integrations for Recurly Subscription Manager and
          Recurly Engage.
        </p>
        <div className="flex gap-3">
          <Link
            href="/signup"
            className="rounded-md bg-emerald-400 px-4 py-2 font-medium text-slate-950 hover:bg-emerald-300"
          >
            Start free trial
          </Link>
          <Link
            href="/pricing"
            className="rounded-md border border-slate-700 px-4 py-2 text-slate-200 hover:bg-slate-900"
          >
            View pricing
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          "Subscription plan changes",
          "In-app churn recovery playbooks",
          "Lifecycle campaign orchestration",
        ].map((item) => (
          <div
            key={item}
            className="rounded-xl border border-slate-800 bg-slate-900/40 p-5 text-slate-200"
          >
            {item}
          </div>
        ))}
      </section>
    </div>
  );
}
