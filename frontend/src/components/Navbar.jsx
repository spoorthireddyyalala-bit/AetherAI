import { Bell, User } from "lucide-react";
import SearchBar from "./common/SearchBar.jsx";

function Navbar() {
  return (
    <header className="flex items-center justify-between border-b border-white/10 bg-slate-950/80 px-6 py-4 backdrop-blur-xl">
      <h1 className="text-xl font-semibold text-white">AI‑Powered Air Quality Intelligence</h1>
      <div className="flex items-center gap-4">
        <SearchBar placeholder="Search AQI data..." />
        <Bell className="text-slate-400" size={18} />
        <User className="text-slate-400" size={18} />
      </div>
    </header>
  );
}

export default Navbar;