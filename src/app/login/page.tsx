export default function LoginPage() {
  return (
    <div className="mx-auto w-full max-w-md rounded-xl border border-slate-800 bg-slate-900/40 p-6">
      <h1 className="text-2xl font-semibold">Log in</h1>
      <p className="mt-2 text-sm text-slate-300">
        Mock auth screen for the Gopher app experience.
      </p>
      <form className="mt-6 space-y-4">
        <input
          type="email"
          placeholder="you@company.com"
          className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
        />
        <button
          type="button"
          className="w-full rounded-md bg-emerald-400 px-3 py-2 text-sm font-medium text-slate-950 hover:bg-emerald-300"
        >
          Continue
        </button>
      </form>
    </div>
  );
}
