import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

function HotspotMonitoring() {
  const markerIcon = L.divIcon({
    html: `<div style="background-color:red;width:16px;height:16px;border-radius:50%;border:2px solid white;"></div>`,
  });

  return (
    <div className="rounded-xl bg-slate-900/70 p-4 border border-slate-800">
      <h2 className="text-lg font-semibold text-white">Regional Hotspot Monitoring</h2>
      <p className="text-sm text-slate-400">
        AetherAI correlates emissions, congestion, and weather inputs.
      </p>

      <MapContainer
        center={[28.6139, 77.2090]} // Delhi
        zoom={5}
        style={{ height: "300px", width: "100%" }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Marker position={[28.6139, 77.2090]} icon={markerIcon}>
          <Popup>Delhi Hotspot</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

export default HotspotMonitoring;
