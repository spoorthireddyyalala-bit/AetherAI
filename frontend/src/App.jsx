
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import AtmosphericPage from "./pages/AtmosphericPage";
import PollutionPage from "./pages/PollutionPage";
import TrendsPage from "./pages/TrendsPage";
import HotspotsPage from "./pages/HotspotsPage";
import InsightsPage from "./pages/InsightsPage";

function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-[#EAF4EE]">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar />

        <main className="min-w-0 flex-1 overflow-y-auto p-5 md:p-7">
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/atmosphere" element={<AtmosphericPage />} />
            <Route path="/pollution" element={<PollutionPage />} />
            <Route path="/trends" element={<TrendsPage />} />
            <Route path="/hotspots" element={<HotspotsPage />} />
            <Route path="/insights" element={<InsightsPage />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/*" element={<DashboardLayout />} />
      </Routes>
    </Router>
  );
}

export default App;
