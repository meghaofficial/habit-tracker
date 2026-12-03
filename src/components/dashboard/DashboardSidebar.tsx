import React from "react";
import { useNavigate } from "react-router-dom";
import {
  LuCalendarDays,
  LuChartNoAxesCombined,
  LuHistory,
  LuListChecks,
  LuMap,
} from "react-icons/lu";
import { GoGoal } from "react-icons/go";

export interface DashboardSidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  masterMenu: Array<{ key: string; label: string; url: string }>;
}

export const DashboardSidebar: React.FC<DashboardSidebarProps> = ({
  activeTab,
  setActiveTab,
  masterMenu,
}) => {
  const navigate = useNavigate();

  const menuIcons: Record<string, React.ReactNode> = {
    track: <LuListChecks className="w-4 h-4" />,
    roadmap: <LuMap className="w-4 h-4" />,
    plan: <GoGoal className="w-4 h-4" />,
    analysis: <LuChartNoAxesCombined className="w-4 h-4" />,
    history: <LuHistory className="w-4 h-4" />,
    calandar: <LuCalendarDays className="w-4 h-4" />,
  };

  const handleNavClick = (tabKey: string, url: string) => {
    setActiveTab(tabKey);
    navigate(url);
  };

  return (
    <aside className="hidden lg:flex fixed top-12 left-0 h-[calc(100vh-3.5rem)] sm:h-[calc(100vh-2.5rem)] w-12 z-30 flex-col items-center py-6 px-2 bg-black/50 backdrop-blur-xl border-r border-white/8 light:border-slate-200/80 shadow-[2px_0_12px_rgba(0,0,0,0.1)] select-none">
      <nav className="flex flex-col items-center gap-3 w-full">
        {masterMenu.map((tab) => {
          const isActive = activeTab === tab.key;

          return (
            <button
              key={tab.key}
              type="button"
              title={tab.label}
              onClick={() => handleNavClick(tab.key, tab.url)}
              className={`relative flex items-center justify-center w-7 h-7 rounded-lg transition-all duration-200 cursor-pointer ${
                isActive
                  ? "bg-linear-to-tr from-indigo-500 via-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-500/30 scale-105"
                  : "text-slate-400 hover:text-white light:text-slate-500 light:hover:text-slate-900 hover:bg-white/8 light:hover:bg-slate-100"
              }`}
              aria-label={tab.label}
            >
              {menuIcons[tab.key]}
            </button>
          );
        })}
      </nav>
    </aside>
  );
};

export default DashboardSidebar;
