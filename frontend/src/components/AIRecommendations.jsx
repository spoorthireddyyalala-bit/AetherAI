function AIRecommendations() {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-cyan-300">AI Recommendations</h2>
      <div className="space-y-3">
        <div className="p-3 rounded bg-slate-800 border border-slate-700 hover:border-cyan-400/30 transition">
          <p className="text-white">Increase green cover in urban zones.</p>
          <p className="text-slate-400 text-sm">Confidence: 92%</p>
        </div>
        <div className="p-3 rounded bg-slate-800 border border-slate-700 hover:border-cyan-400/30 transition">
          <p className="text-white">Optimize traffic flow to reduce PM2.5.</p>
          <p className="text-slate-400 text-sm">Confidence: 88%</p>
        </div>
      </div>
      <button className="mt-4 w-full rounded-lg bg-cyan-500/20 py-2 text-cyan-300 hover:bg-cyan-500/30 transition">
        Open Simulation Workspace
      </button>
    </div>
  );
}

export default AIRecommendations;

