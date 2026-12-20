
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
} from "react-leaflet";

function HotspotMonitoring({ data }) {
  const latitude = data.location.latitude;
  const longitude = data.location.longitude;

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl border border-[#D7E7DB]">
        <MapContainer
          key={`${latitude}-${longitude}`}
          center={[latitude, longitude]}
          zoom={11}
          scrollWheelZoom={true}
          style={{ height: "420px", width: "100%" }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <CircleMarker
            center={[latitude, longitude]}
            radius={16}
            pathOptions={{
              color: "#174C38",
              fillColor: "#39845B",
              fillOpacity: 0.8,
              weight: 3,
            }}
          >
            <Popup>
              <div>
                <strong>
                  {data.location.name}, {data.location.country}
                </strong>
                <br />
                AQI: {data.aqi}
                <br />
                {data.category}
              </div>
            </Popup>
          </CircleMarker>
        </MapContainer>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl bg-[#EFF6F0] p-4">
          <p className="text-xs text-[#668174]">Latitude</p>
          <p className="mt-1 font-semibold text-[#174C38]">
            {latitude.toFixed(5)}
          </p>
        </div>

        <div className="rounded-xl bg-[#EFF6F0] p-4">
          <p className="text-xs text-[#668174]">Longitude</p>
          <p className="mt-1 font-semibold text-[#174C38]">
            {longitude.toFixed(5)}
          </p>
        </div>

        <div className="rounded-xl bg-[#EFF6F0] p-4">
          <p className="text-xs text-[#668174]">Current US AQI</p>
          <p className="mt-1 font-semibold text-[#174C38]">
            {data.aqi}
          </p>
        </div>
      </div>

      <p className="text-xs leading-5 text-[#668174]">
        The marker represents the selected city's modeled air-quality
        location. It does not represent an individual monitoring station
        or a verified pollution hotspot.
      </p>
    </div>
  );
}

export default HotspotMonitoring;
