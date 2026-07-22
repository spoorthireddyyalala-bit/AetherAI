import React from "react";

function ProgressBar({ value }) {
  return (
    <div className="w-full bg-slate-800 rounded-md overflow-hidden h-3">
      <div
        className="bg-emerald-500 h-3 transition-all duration-300"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

export default ProgressBar;
