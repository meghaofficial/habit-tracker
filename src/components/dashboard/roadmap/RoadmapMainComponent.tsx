import { roadmapDataTest } from "../../../staticData";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import ViewRoadmap from "./viewRoadmap/ViewRoadmap";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import CreateRoadmap from "./createRoadmap/CreateRoadmap";
import EditRoadmap from "./editRoadmap/EditRoadmap";

const RoadmapMainComponent = () => {
  const [activeRoadmap, setActiveRoadmap] = useState("");
  const [showComp, setShowComp] = useState("CREATE");
  const navigate = useNavigate();
  const params = useParams();
  const location = useLocation();
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  useEffect(() => {
    if (params?.id) {
      setActiveRoadmap(params?.id);
      if (location.pathname.includes(`roadmap/${params?.id}/edit`)) {
        setShowComp("EDIT");
        return;
      }
      setShowComp("VIEW");
      return;
    }
    setShowComp("CREATE");
    return;
  }, [params, location.pathname]);

  useEffect(() => {
    const handleClickOutside = () => {
      setOpenMenuId(null);
    };

    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  return (
    <div className="w-full flex">
      {/* left */}
      <div className="w-[20%] border-r border-white/10 h-[calc(100vh-56px)] bg-[#101015]">
        <div className="w-full">
          {/* header */}
          <div className="flex items-center justify-between px-4 py-3 pt-3.5 border-b border-white/10">
            <h2 className="text-sm font-semibold text-white">My Roadmaps</h2>
            <span className="text-[11px] text-gray-500">
              {roadmapDataTest.length} roadmaps
            </span>
          </div>

          {/* list */}
          <div className="flex flex-col h-[calc(100vh-170px)] overflow-y-auto">
            {roadmapDataTest.map((roadmap) => (
              <div
                onClick={() => navigate(`/roadmap/${roadmap.id}`)}
                key={roadmap.id}
                className={`group flex items-center gap-3 py-2.5 px-2 ps-4 border-b border-white/10 ${roadmap.id === activeRoadmap && "bg-white/4"} hover:bg-white/3 transition-all cursor-pointer`}
              >
                {/* Roadmap Icon */}
                <div
                  className={`w-7 h-7 shrink-0 rounded-lg ${roadmap.id === activeRoadmap ? "border-violet-500 bg-violet-500/10" : "border-violet-400/10 bg-violet-500/15"} border flex items-center justify-center overflow-hidden`}
                >
                  {roadmap.icon ? (
                    <img
                      src={roadmap.icon}
                      alt={roadmap.name}
                      className="w-4 h-4 object-contain"
                    />
                  ) : (
                    <span className="text-violet-400 font-semibold">
                      {roadmap.name.charAt(0)}
                    </span>
                  )}
                </div>

                {/* Roadmap Details */}
                <div className="flex-1 min-w-0">
                  <h3
                    className={`text-[11px] font-semibold ${roadmap.id === activeRoadmap ? "text-violet-300" : "text-gray-100"} truncate`}
                  >
                    {roadmap.name}
                  </h3>

                  <p className="text-[10px] text-gray-400 mt-px">
                    {roadmap.completed_tasks}/{roadmap.total_tasks} tasks
                    completed
                  </p>
                </div>

                {/* More Options */}
                {/* More Options */}
                <div className="relative">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpenMenuId(
                        openMenuId === roadmap.id ? null : roadmap.id,
                      );
                    }}
                    className="text-gray-400 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-all"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <circle cx="12" cy="5" r="1.8" />
                      <circle cx="12" cy="12" r="1.8" />
                      <circle cx="12" cy="19" r="1.8" />
                    </svg>
                  </button>

                  {/* Dropdown Menu */}
                  {openMenuId === roadmap.id && (
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="absolute right-0 top-full mt-1 w-36 bg-[#1b1c27] border border-white/10 rounded-lg shadow-xl z-50 py-1"
                    >
                      <button
                        onClick={() => {
                          setOpenMenuId(null);
                          navigate(`/roadmap/${roadmap.id}/edit`);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs text-gray-200 hover:bg-white/10 transition-colors"
                      >
                        <Pencil size={14} />
                        Edit
                      </button>

                      <button
                        onClick={() => {
                          setOpenMenuId(null);
                          console.log("Delete:", roadmap.id);
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-xs text-red-400 hover:bg-red-500/10 transition-colors"
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* button */}
          <div className="p-3">
            <button
              onClick={() => navigate(`/roadmap`)}
              className="flex items-center cursor-pointer w-full justify-center gap-2 px-5 py-2 rounded-xl text-sm font-medium text-white bg-linear-to-b from-[#29243e] to-[#171525] border border-violet-400/80 transition-all duration-200 "
            >
              <Plus size={15} />
              <span className="text-[13px]">Create Roadmap</span>
            </button>
          </div>
        </div>
      </div>

      {/* right */}
      {showComp === "VIEW" && (
        <div className="w-[80%]">
          <ViewRoadmap />
        </div>
      )}
      {showComp === "CREATE" && (
        <div className="w-[80%]">
          <CreateRoadmap />
        </div>
      )}
      {showComp === "EDIT" && (
        <div className="w-[80%]">
          <EditRoadmap />
        </div>
      )}
    </div>
  );
};

export default RoadmapMainComponent;
