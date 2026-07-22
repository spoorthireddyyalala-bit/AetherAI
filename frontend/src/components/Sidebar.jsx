function Sidebar() {
  return (
    <aside className="hidden md:flex w-72 flex-col border-r border-slate-800 bg-slate-950/90 p-6 backdrop-blur-xl">
      <h2 className="text-xl font-bold text-cyan-400 mb-6">AetherAI</h2>
      <nav className="space-y-3">
        <a href="/" className="block p-2 rounded hover:bg-cyan-500/20 hover:text-cyan-300">Dashboard</a>
        <a href="/analysis" className="block p-2 rounded hover:bg-cyan-500/20 hover:text-cyan-300">Analysis</a>
        <a href="/map" className="block p-2 rounded hover:bg-cyan-500/20 hover:text-cyan-300">Map View</a>
        <a href="/suggestions" className="block p-2 rounded hover:bg-cyan-500/20 hover:text-cyan-300">Suggestions</a>
      </nav>
    </aside>
  );
}

export default Sidebar;

