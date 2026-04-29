export default function SignupPage() {
  return (
    <div className="mx-auto w-full max-w-md rounded-xl border border-slate-800 bg-slate-900/40 p-6">
      <h1 className="text-2xl font-semibold">Start your free trial</h1>
      <p className="mt-2 text-sm text-slate-300">
        Mock signup flow. This will connect to Recurly Subscription Manager at
        implementation time.
      </p>
      <form className="mt-6 space-y-4">
        <input
          type="text"
          placeholder="Company name"
          className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
        />
        <input
          type="email"
          placeholder="Work email"
          className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
        />
        <select className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm">
          <option>Starter</option>
          <option>Growth</option>
          <option>Scale</option>
        </select>
        <button
          type="button"
          className="w-full rounded-md bg-emerald-400 px-3 py-2 text-sm font-medium text-slate-950 hover:bg-emerald-300"
        >
          Create account
        </button>
      </form>
    </div>
  );
}
