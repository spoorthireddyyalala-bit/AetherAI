function Header() {
  return (
    <header className="flex items-center justify-between border-b border-slate-800 pb-3">
      <h1 className="text-2xl font-semibold text-white">AI‑Powered Air Quality Intelligence</h1>
      <input
        type="text"
        placeholder="Search..."
        className="rounded bg-slate-800 px-3 py-1 text-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-400"
      />
    </header>
  );
}

export default Header;

