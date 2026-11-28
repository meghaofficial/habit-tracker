import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { fullStackRoadmap } from "../../../../staticData";
import RoadmapTree from "./RoadmapTree";
import { axiosPrivate } from "../../../../api/axios";
import { useParams } from "react-router-dom";
import type {
  GetRoadmapResponseI,
  RoadmapNodeI,
  RoadmapResponseI,
} from "../roadmap.types";
import { Icon } from "@iconify/react";

const statusStyles = {
  "In Progress": "text-sky-400 bg-sky-500/10 border-sky-400/30",
  Pending: "text-amber-400 bg-amber-500/10 border-amber-400/30",
  Completed: "text-emerald-400 bg-emerald-500/10 border-emerald-400/30",
};

const statusDotStyles = {
  "In Progress": "bg-sky-400",
  Pending: "bg-amber-400",
  Completed: "bg-emerald-400",
};

const MidSection = ({
  setActiveNodeID,
  activeNodeID,
  isSidebarOpen,
}: {
  setActiveNodeID: Dispatch<SetStateAction<string>>;
  activeNodeID: string;
  isSidebarOpen: boolean;
}) => {
  const { id } = useParams();
  const [roadmapData, setRoadmapData] = useState<RoadmapResponseI | null>(null);

  const getRoadmapDetails = async () => {
    if (!id) return;
    try {
      const response = await axiosPrivate.get<GetRoadmapResponseI>(
        `/api/roadmap/${id}`,
      );
      if (response.data.success) {
        setRoadmapData(response?.data?.data);
      }
    } catch (error) {
      console.error(error);
    }
  };

  console.log("r", roadmapData);

  useEffect(() => {
    getRoadmapDetails();
  }, []);

  return (
    <div className="w-full bg-[#101015] pt-4">
      {/* Top Section */}
      <div className="flex items-center justify-between gap-4 px-5 pb-4 border-b border-white/10">
        {/* Icon */}
        <div className={`${!isSidebarOpen && "left-8 relative"}`}>
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 shrink-0 rounded-lg bg-violet-500/15 border border-violet-400/20 flex items-center justify-center">
              {roadmapData?.icon?.icon_type === "url" ||
              roadmapData?.icon?.icon_type === "upload" ? (
                <img
                  src={roadmapData?.icon?.value}
                  className="w-4 h-4 object-contain"
                />
              ) : (
                <Icon
                  icon={roadmapData?.icon?.value || "tabler:code"}
                  width={24}
                  height={24}
                />
              )}
            </div>

            {/* Details */}
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="text-base text-[13px] font-semibold text-white truncate">
                  {roadmapData?.name}
                </h2>
                {/* status */}
                <span
                  className={`inline-flex text-[8px] items-center gap-1 px-1.5 py-0.5 rounded-full text-xs font-medium border ${
                    statusStyles[roadmapData?.status || "Pending"]
                  }`}
                >
                  <span
                    className={`w-1 h-1 rounded-full ${statusDotStyles[roadmapData?.status || "Pending"]}`}
                  />
                  {roadmapData?.status || "Pending"}
                </span>
                {/* edit */}
                <button
                  className="flex items-center gap-1 py-1 rounded-lg text-sm font-medium text-white/50 cursor-pointer transition-all"
                  onClick={() => setActiveNodeID("")}
                  title="Edit"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m15 5 4 4M4 20l4-.8L19 8a2.8 2.8 0 0 0-4-4L4 15z" />
                  </svg>
                </button>
              </div>
              <p className="text-[12px] text-gray-400 mt-px truncate">
                {roadmapData?.description || "Your learning roadmap"}
              </p>
            </div>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3 shrink-0">
          {/* <button
            className="flex items-center gap-1 p-1 rounded-lg text-sm font-medium text-white bg-violet-600 border border-violet-400/40 hover:bg-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.2)] transition-all"
            onClick={() => setActiveNodeID("")}
            title="Edit"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m15 5 4 4M4 20l4-.8L19 8a2.8 2.8 0 0 0-4-4L4 15z" />
            </svg>
          </button> */}
          <button
            // onClick={onPreview}
            className="flex items-center gap-1 p-1.5 rounded-lg text-sm font-medium text-gray-200 bg-[#14141b] border border-white/20 hover:border-violet-400/60 hover:bg-white/5 transition-all"
            title="Add Node"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            <span className="text-[12px]">Add Node</span>
          </button>
        </div>
      </div>

      {/* Roadmap Tree */}
      <RoadmapTree
        nodes={roadmapData?.nodes ?? []}
        activeNodeID={activeNodeID}
        setActiveNodeID={setActiveNodeID}
      />
    </div>
  );
};

export default MidSection;
