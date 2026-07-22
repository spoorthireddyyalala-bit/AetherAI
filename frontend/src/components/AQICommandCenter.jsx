function AQICommandCenter() {
  return (
    <div className="rounded-xl bg-slate-900/70 p-4 border border-slate-800">
      <h2 className="text-lg font-semibold text-white">Air Quality Command Center</h2>
      <p className="text-sm text-slate-400">
        Monitor live AQI, forecast risk exposure, and guide interventions.
      </p>

      <div className="mt-4 flex items-center justify-between">
        <div>
          <p className="text-4xl font-bold text-cyan-300">162</p>
          <p className="text-sm text-slate-400">Current AQI – High Risk</p>
        </div>
        <div className="text-right text-sm text-slate-400">
          <p>Wind 12 km/h</p>
          <p>Humidity 68%</p>
          <p>Temp 31°C</p>
          <p className="text-sm text-cyan-300">Confidence 94%</p>
        </div>
      </div>
    </div>
  );
}

export default AQICommandCenter;
