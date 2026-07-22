import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import AnalysisPage from "./pages/AnalysisPage";
import MapView from "./components/map/MapView";
import SuggestionsPage from "./pages/SuggestionsPage";

function App() {
  return (
    <Router>
      <div className="flex flex-col h-screen bg-slate-950 text-slate-200">
        <Navbar />
        <div className="flex flex-1">
          <Sidebar />
          <main className="flex-1 p-6 space-y-6 overflow-y-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/analysis" element={<AnalysisPage />} />
              <Route path="/map" element={<MapView />} />
              <Route path="/suggestions" element={<SuggestionsPage />} />

            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;