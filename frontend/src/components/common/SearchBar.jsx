
import { Search } from "lucide-react";

function SearchBar({ placeholder = "Search..." }) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 transition focus-within:border-cyan-400 focus-within:ring-2 focus-within:ring-cyan-100">

      <Search size={18} className="text-slate-400" />

      <input
        type="text"
        placeholder={placeholder}
        className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
      />

    </div>
  );
}

export default SearchBar;
