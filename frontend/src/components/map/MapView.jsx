import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

function MapView() {
  const [aqiData, setAqiData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/aqi/all");
        const data = await res.json();

        const formatted = Object.entries(data).map(([city, aqi]) => {
          const coords = {
            Delhi: [28.6139, 77.2090],
            Mumbai: [19.0760, 72.8777],
            Bengaluru: [12.9716, 77.5946],
          }[city];
          return { city, aqi, coords };
        });

        setAqiData(formatted);
      } catch (err) {
        console.error("Error fetching AQI data:", err);
      }
    };
    fetchData();
  }, []);

  const getColor = (aqi) => {
    if (aqi <= 50) return "green";
    if (aqi <= 100) return "yellow";
    if (aqi <= 200) return "orange";
    return "red";
  };

  return (
    <div className="relative h-screen w-full">
      {aqiData.length === 0 && (
        <div className="absolute top-4 left-4 bg-slate-800 text-white p-2 rounded">
          Loading AQI data...
        </div>
      )}
      <MapContainer
        center={[22.9734, 78.6569]}
        zoom={5}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        {aqiData.map((loc) => (
          <Marker
            key={loc.city}
            position={loc.coords}
            icon={L.divIcon({
              className: "custom-icon",
              html: `<div style="
                background-color:${getColor(loc.aqi)};
                width:18px;
                height:18px;
                border-radius:50%;
                border:2px solid white;
              "></div>`,
            })}
          >
            <Popup>
              <strong>{loc.city}</strong>
              <br />
              AQI: {loc.aqi}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default MapView;


