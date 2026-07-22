import { useEffect, useState } from "react";

function SuggestionsPage() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/alerts");
        const data = await res.json();
        setAlerts(data.alerts || []);
      } catch (err) {
        console.error("Error fetching alerts:", err);
      }
    };
    fetchAlerts();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Health & Safety Alerts</h1>
      <ul className="space-y-2 mt-4">
        {alerts.length === 0 && (
          <p className="text-slate-400">No alerts available right now.</p>
        )}
        {alerts.map((alert) => (
          <li key={alert.id} className="p-3 bg-slate-800 rounded">
            <strong>{alert.title}</strong> ({alert.severity})
            <p>{alert.message}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SuggestionsPage;

