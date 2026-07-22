import { Search } from "lucide-react";

function SearchBar({ placeholder = "Search..." }) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2">
      <Search size={18} className="text-slate-400" />
      <input
        type="text"
        placeholder={placeholder}
        className="flex-1 bg-transparent text-sm text-slate-200 outline-none"
      />
    </div>
  );
}

export default SearchBar;