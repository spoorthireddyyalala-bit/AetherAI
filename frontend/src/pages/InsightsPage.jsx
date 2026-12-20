
import {
  Lightbulb,
  ShieldCheck,
  Activity,
  Wind,
  HeartPulse,
} from "lucide-react";

import useAirQualityData from "../hooks/useAirQualityData";
import AirQualityPageState from "../components/AirQualityPageState";

function InsightsPage() {
  const { city, data, loading, error, refresh } = useAirQualityData();

  if (loading || error) {
    return (
      <AirQualityPageState
        loading={loading}
        error={error}
        city={city}
        onRetry={refresh}
      />
    );
  }

  const aqi = data.aqi;

  const pollutants = [
    { name: "PM2.5", value: data.current.pm2_5 ?? 0 },
    { name: "PM10", value: data.current.pm10 ?? 0 },
    { name: "Carbon Monoxide", value: data.current.carbon_monoxide ?? 0 },
    { name: "Nitrogen Dioxide", value: data.current.nitrogen_dioxide ?? 0 },
    { name: "Sulphur Dioxide", value: data.current.sulphur_dioxide ?? 0 },
    { name: "Ozone", value: data.current.ozone ?? 0 },
  ];

  const dominant = pollutants.reduce((max, item) =>
    item.value > max.value ? item : max
  );

  let assessment = {
    title: "Good Air Quality",
    description: "Air quality is satisfactory for most people.",
    action: "Normal outdoor activities are suitable.",
    color: "text-[#39845B]",
    background: "bg-[#E2F0E5]",
  };

  if (aqi > 50 && aqi <= 100) {
    assessment = {
      title: "Moderate Air Quality",
      description: "Air quality is acceptable, but some pollutants may affect sensitive individuals.",
      action: "Sensitive individuals should monitor their symptoms.",
      color: "text-amber-600",
      background: "bg-amber-50",
    };
  } else if (aqi <= 150 && aqi > 100) {
    assessment = {
      title: "Unhealthy for Sensitive Groups",
      description: "Sensitive individuals may experience health effects.",
      action: "Children and sensitive individuals should reduce prolonged outdoor exertion.",
      color: "text-orange-600",
      background: "bg-orange-50",
    };
  } else if (aqi <= 200 && aqi > 150) {
    assessment = {
      title: "Unhealthy Air Quality",
      description: "Health effects may occur for everyone, especially sensitive groups.",
      action: "Reduce prolonged or strenuous outdoor activity.",
      color: "text-red-600",
      background: "bg-red-50",
    };
  } else if (aqi <= 300 && aqi > 200) {
    assessment = {
      title: "Very Unhealthy",
      description: "Health alert: increased risk of health effects.",
      action: "Avoid prolonged outdoor exertion and follow local health guidance.",
      color: "text-purple-700",
      background: "bg-purple-50",
    };
  } else if (aqi > 300) {
    assessment = {
      title: "Hazardous Air Quality",
      description: "Health warnings of emergency conditions.",
      action: "Avoid outdoor exertion and follow official public-health guidance.",
      color: "text-red-800",
      background: "bg-red-50",
    };
  }

  const insights = [];

  if (aqi > 100) {
    insights.push({
      title: "Reduce outdoor exposure",
      message: "Consider limiting prolonged outdoor activities while air quality is elevated.",
      icon: ShieldCheck,
    });
  }

  if ((data.current.pm2_5 ?? 0) > 15) {
    insights.push({
      title: "Fine particulate matter detected",
      message: `PM2.5 concentration is ${data.current.pm2_5} ${data.units.pm2_5}. Fine particles can penetrate deep into the lungs.`,
      icon: Wind,
    });
  }

  if ((data.current.pm10 ?? 0) > 45) {
    insights.push({
      title: "Elevated coarse particles",
      message: `PM10 concentration is ${data.current.pm10} ${data.units.pm10}. Dust and coarse particles may contribute to respiratory irritation.`,
      icon: Activity,
    });
  }

  if ((data.current.ozone ?? 0) > 100) {
    insights.push({
      title: "Elevated ozone levels",
      message: "Avoid strenuous outdoor activity during periods of elevated ozone.",
      icon: HeartPulse,
    });
  }

  if (insights.length === 0) {
    insights.push({
      title: "No elevated threshold detected",
      message: "The selected pollutant checks did not identify elevated levels using the configured thresholds.",
      icon: ShieldCheck,
    });
  }

  return (
    <div className="space-y-7 pb-8 text-[#243B30]">

      {/* PAGE HEADER */}
      <div>
        <p className="text-xs font-bold tracking-[0.2em] text-[#39845B]">
          06 / AI INSIGHTS
        </p>

        <h1 className="mt-2 text-3xl font-bold text-[#174C38]">
          Air Quality Intelligence
        </h1>

        <p className="mt-2 text-sm text-[#668174]">
          Data-driven observations and recommendations for {data.location.name}.
        </p>
      </div>

      {/* AQI ASSESSMENT AND RECOMMENDATION */}
      <div className="grid gap-6 xl:grid-cols-3">

        <div className="rounded-2xl bg-white p-6 shadow-sm xl:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-[#668174]">
                Current Air Quality Assessment
              </p>

              <h2 className="mt-3 text-5xl font-bold text-[#174C38]">
                {aqi}
              </h2>

              <p className="mt-2 text-xs text-[#8BA294]">
                US Air Quality Index
              </p>
            </div>

            <div className={`rounded-2xl p-5 ${assessment.background}`}>
              <Activity className={assessment.color} size={38} />
            </div>
          </div>

          <div className="mt-6 border-t border-[#E2EEE5] pt-5">
            <h3 className={`text-xl font-bold ${assessment.color}`}>
              {assessment.title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#668174]">
              {assessment.description}
            </p>
          </div>
        </div>

        {/* IMPROVED PRIORITY RECOMMENDATION */}
        <div className="flex flex-col justify-between rounded-2xl bg-[#174C38] p-6 text-white shadow-sm">

          <div>
            <div className="flex items-center gap-3 border-b border-white/15 pb-5">
              <div className="rounded-xl bg-white/10 p-3">
                <Lightbulb size={25} />
              </div>

              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-white/60">
                  Recommended Action
                </p>

                <h3 className="mt-1 text-lg font-semibold">
                  Priority Recommendation
                </h3>
              </div>
            </div>

            <div className="mt-7">
              <p className="text-xs font-medium text-white/60">
                BASED ON CURRENT AQI
              </p>

              <p className="mt-3 text-xl font-bold leading-8">
                {assessment.action}
              </p>
            </div>
          </div>

          <div className="mt-8 rounded-xl bg-white/10 p-4">
            <p className="text-sm leading-6 text-white/80">
              Follow this recommendation while the current air-quality
              conditions persist.
            </p>
          </div>
        </div>
      </div>

      {/* DOMINANT POLLUTANT AND DATA INSIGHTS */}
      <div className="mt-2 grid gap-6 xl:grid-cols-2">

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-[#174C38]">
            Dominant Pollutant
          </h2>

          <p className="mt-1 text-sm text-[#668174]">
            Highest numerical concentration among the displayed pollutants.
          </p>

          <div className="mt-6 rounded-xl bg-[#EFF6F0] p-5">
            <p className="text-sm text-[#668174]">
              Highest concentration
            </p>

            <h3 className="mt-2 text-2xl font-bold text-[#174C38]">
              {dominant.name}
            </h3>

            <p className="mt-2 text-3xl font-bold text-[#39845B]">
              {dominant.value} μg/m³
            </p>
          </div>

          <p className="mt-4 text-xs leading-5 text-[#8BA294]">
            This identifies the largest numerical concentration, not necessarily
            the pollutant contributing most to AQI or health risk.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-[#174C38]">
            What the Data Tells Us
          </h2>

          <p className="mt-1 text-sm text-[#668174]">
            Observations based on current pollutant readings.
          </p>

          <div className="mt-6 space-y-5">
            {insights.map((insight, index) => {
              const Icon = insight.icon;

              return (
                <div key={index} className="flex gap-3">
                  <div className="h-fit rounded-lg bg-[#E2F0E5] p-2 text-[#39845B]">
                    <Icon size={19} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-[#174C38]">
                      {insight.title}
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-[#668174]">
                      {insight.message}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* DATA TRANSPARENCY */}
      <div className="rounded-2xl border border-[#D7E7DB] bg-[#E2F0E5] p-6">
        <div className="flex items-center gap-3">
          <ShieldCheck className="text-[#39845B]" size={24} />

          <h2 className="font-bold text-[#174C38]">
            About These Insights
          </h2>
        </div>

        <p className="mt-3 text-sm leading-6 text-[#668174]">
          These insights are generated using AQI categories and pollutant
          concentration thresholds. They are rule-based recommendations,
          not predictions from a trained AI model or personalized medical advice.
        </p>

        <p className="mt-3 text-xs text-[#668174]">
          Data source: {data.source}
        </p>
      </div>

    </div>
  );
}

export default InsightsPage;
