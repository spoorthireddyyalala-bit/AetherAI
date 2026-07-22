import MapView from "../components/map/MapView.jsx";

function MapPage() {
  return (
    <div className="h-[70vh]">
      <h2 className="text-2xl font-bold mb-4">Live AQI Map</h2>
      <MapView />
    </div>
  );
}
export default MapPage;