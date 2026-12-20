
import AQICommandCenter from "./AQICommandCenter";

function MainDashboard() {
  return (
    <div className="space-y-6">

      <div>
        <p className="text-xs font-bold tracking-[0.2em] text-[#39845B]">
          01 / CITY OVERVIEW
        </p>

        <h1 className="mt-2 text-3xl font-bold text-[#174C38]">
          Your City's Air Quality
        </h1>

        <p className="mt-2 text-sm text-[#668174]">
          Get a clear picture of the air quality in your selected city.
        </p>
      </div>

      <AQICommandCenter />

    </div>
  );
}

export default MainDashboard;
