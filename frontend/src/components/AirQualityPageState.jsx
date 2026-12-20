
import { RefreshCw } from "lucide-react";

export default function AirQualityPageState({
  loading,
  error,
  city,
  onRetry,
}) {
  if (loading) {
    return (
      <div className="rounded-2xl bg-white p-10 text-center text-[#668174]">
        <RefreshCw className="mx-auto mb-3 animate-spin" size={28} />
        Loading air-quality data for {city}...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl bg-white p-8 text-center">
        <p className="font-semibold text-red-600">{error}</p>
        <button
          onClick={onRetry}
          className="mt-4 rounded-lg bg-[#26734D] px-5 py-2 text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  return null;
}
