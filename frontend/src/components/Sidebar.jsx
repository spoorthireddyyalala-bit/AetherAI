
import { NavLink, useLocation } from "react-router-dom";
import {
  Activity,
  CloudSun,
  PieChart,
  TrendingUp,
  Map,
  Lightbulb,
} from "lucide-react";

function Sidebar() {
  const location = useLocation();

  const links = [
    { name: "City Overview", path: "/dashboard", icon: Activity },
    { name: "Atmospheric Conditions", path: "/atmosphere", icon: CloudSun },
    { name: "Pollution Intelligence", path: "/pollution", icon: PieChart },
    { name: "AQI Trends", path: "/trends", icon: TrendingUp },
    { name: "Hotspot Monitoring", path: "/hotspots", icon: Map },
    { name: "AI Insights", path: "/insights", icon: Lightbulb },
  ];

  return (
    <aside className="flex w-64 min-h-screen shrink-0 flex-col border-r border-[#D7E7DB] bg-white p-5">
      {/* Branding */}
      <div className="mb-9 flex items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E2F0E5] text-[#26734D]">
          <Activity size={22} />
        </div>

        <h2 className="text-xl font-bold text-[#174C38]">
          Aether<span className="text-[#39845B]">AI</span>
        </h2>
      </div>

      {/* Navigation */}
      <p className="mb-3 px-3 text-[10px] font-bold tracking-[0.18em] text-[#8BA294]">
        MAIN MENU
      </p>

      <nav className="space-y-2">
        {links.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={`${path}${location.search}`}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-[#E2F0E5] text-[#26734D] shadow-sm"
                  : "text-[#668174] hover:bg-[#F1F7F2] hover:text-[#174C38]"
              }`
            }
          >
            <Icon size={19} />
            <span>{name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Bottom branding */}
      <div className="mt-auto rounded-xl bg-[#F1F7F2] p-4">
        <p className="text-sm font-semibold text-[#174C38]">
          AetherAI Intelligence
        </p>
        <p className="mt-1 text-xs leading-5 text-[#789084]">
          Understand your air. Make better decisions.
        </p>
      </div>

    </aside>
  );
}

export default Sidebar;
