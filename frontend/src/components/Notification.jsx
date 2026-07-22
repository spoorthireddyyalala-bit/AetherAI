import React from "react";
import { AlertTriangle } from "lucide-react";

function Notification({ message }) {
  if (!message) return null;

  return (
    <div className="flex items-center gap-2 bg-yellow-500/20 border border-yellow-500/30 text-yellow-300 rounded-md p-3 mb-4">
      <AlertTriangle size={18} />
      <span>{message}</span>
    </div>
  );
}

export default Notification;
