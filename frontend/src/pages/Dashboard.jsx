import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import MainDashboard from "../components/MainDashboard";
import AIRecommendations from "../components/AIRecommendations";

function Dashboard() {
  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-slate-200">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-y-auto p-6 space-y-6">
        <Header />
        <MainDashboard />
      </div>

      {/* Right panel */}
      <div className="w-80 border-l border-slate-800 bg-slate-900/70 p-4 backdrop-blur-lg">
        <AIRecommendations />
      </div>
    </div>
  );
}

export default Dashboard;

