
import { Bell, User } from "lucide-react";
import SearchBar from "./common/SearchBar.jsx";

function Navbar() {
  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">

      <h1 className="text-xl font-semibold text-slate-900">
        Aether<span className="text-cyan-600">AI</span>
      </h1>

      <div className="flex items-center gap-4">
        <SearchBar placeholder="Search AQI data..." />

        <Bell className="text-slate-500" size={18} />

        <User className="text-slate-500" size={18} />
      </div>

    </header>
  );
}

export default Navbar;
