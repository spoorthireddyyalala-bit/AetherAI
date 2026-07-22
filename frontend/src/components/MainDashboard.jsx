function MainDashboard() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="rounded-xl bg-slate-900/70 p-4 border border-slate-800 shadow-lg">
        <h2 className="text-lg font-semibold text-cyan-300 mb-2">AQI Command Center</h2>
        <p className="text-4xl font-bold text-white">82</p>
        <p className="text-slate-400">Moderate air quality</p>
      </div>

      <div className="rounded-xl bg-slate-900/70 p-4 border border-slate-800 shadow-lg">
        <h2 className="text-lg font-semibold text-cyan-300 mb-2">Pollution Composition</h2>
        <p className="text-slate-400">PM2.5: 45 µg/m³ | PM10: 70 µg/m³</p>
      </div>

      <div className="rounded-xl bg-slate-900/70 p-4 border border-slate-800 shadow-lg">
        <h2 className="text-lg font-semibold text-cyan-300 mb-2">Hotspot Monitoring</h2>
        <p className="text-slate-400">Delhi, Mumbai, Bengaluru</p>
      </div>
    </section>
  );
}

export default MainDashboard;
