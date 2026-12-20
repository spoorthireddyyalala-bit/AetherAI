
function AIRecommendations() {
  return (
    <div className="space-y-5">

      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-cyan-600">
          AI Insights
        </p>
        <h2 className="mt-1 text-lg font-bold text-slate-900">
          AI Recommendations
        </h2>
      </div>

      <div className="space-y-3">

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:border-cyan-300">
          <p className="text-sm font-medium text-slate-800">
            Increase green cover in urban zones.
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Confidence: 92%
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:border-cyan-300">
          <p className="text-sm font-medium text-slate-800">
            Optimize traffic flow to reduce PM2.5.
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Confidence: 88%
          </p>
        </div>

      </div>

      <button className="w-full rounded-xl bg-cyan-600 py-3 text-sm font-semibold text-white transition hover:bg-cyan-700">
        Open Simulation Workspace
      </button>

    </div>
  );
}

export default AIRecommendations;
