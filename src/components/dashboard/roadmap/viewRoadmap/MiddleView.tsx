import { useState, type Dispatch, type SetStateAction } from "react";
import { fullStackRoadmap } from "../../../../staticData";
import RoadmapTree from "./RoadmapTree";

const MiddleView = ({
  setActiveNodeID,
}: {
  setActiveNodeID: Dispatch<SetStateAction<string>>;
}) => {
  // const progress = roadmap.total_tasks
  //   ? Math.round(
  //       (roadmap.completed_tasks / roadmap.total_tasks) * 100
  //     )
  //   : 0;
  const progress = 50;

  return (
    <div className="w-full bg-[#101015] pt-4">
      {/* Top Section */}
      <div className="flex items-center justify-between gap-4 px-5 pb-4 border-b border-white/10">
        <div className="flex items-center gap-3 min-w-0">
          {/* Icon */}
          <div className="w-10 h-10 shrink-0 rounded-lg bg-violet-500/15 border border-violet-400/20 flex items-center justify-center">
            {fullStackRoadmap.icon ? (
              <img
                src={fullStackRoadmap.icon}
                alt=""
                className="w-7 h-7 object-contain"
              />
            ) : (
              <span className="text-xl text-violet-400">✦</span>
            )}
          </div>

          {/* Details */}
          <div className="min-w-0">
            <h2 className="text-base text-[13px] font-semibold text-white truncate">
              {fullStackRoadmap.name}
            </h2>
            <p className="text-[12px] text-gray-400 mt-px truncate">
              {fullStackRoadmap.description || "Your learning roadmap"}
            </p>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Status */}
          <span className="flex items-center text-[10px] gap-2 px-2 py-1 rounded-full text-xs font-medium text-sky-400 bg-sky-500/10 border border-sky-400/30">
            <span className="w-2 h-2 rounded-full bg-sky-400" />
            {"In Progress"}
          </span>

          {/* Share */}
          {/* <button
            // onClick={onShare}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white bg-linear-to-r from-violet-600 to-purple-600 border border-violet-400/40 shadow-[0_0_12px_rgba(139,92,246,0.2)] hover:brightness-110 transition-all"
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <path d="m8.7 10.7 6.6-4.4M8.7 13.3l6.6 4.4" />
            </svg>
            Share
          </button> */}
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex items-center justify-between gap-5 pt-2 pb-3 px-5 border-b border-white/10">
        {/* Progress */}
        <div className="flex items-center gap-4 flex-1 max-w-57.5">
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] text-gray-400">Progress</span>
              <span className="text-[10px] font-semibold text-white">
                {progress}%
              </span>
            </div>

            <div className="w-full h-2 rounded-full bg-gray-700/60 overflow-hidden">
              <div
                className="h-full rounded-full bg-linear-to-r from-violet-600 to-purple-400 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 shrink-0">
          {/* <button
            // onClick={onPreview}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-gray-200 bg-[#14141b] border border-white/20 hover:border-violet-400/60 hover:bg-white/5 transition-all"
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
              <path d="m8 5 12 7-12 7z" />
            </svg>
            Preview
          </button> */}

          <button className="flex items-center gap-1 px-2 py-1 rounded-lg text-sm font-medium text-white bg-violet-600 border border-violet-400/40 hover:bg-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.2)] transition-all">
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
            <span className="text-[12px]">Edit</span>
          </button>
        </div>
      </div>

      {/* Roadmap Tree */}
      <RoadmapTree
        roadmap={fullStackRoadmap}
        setActiveNodeID={setActiveNodeID}
        onNodeClick={(node: any) => {
          console.log("Open node:", node.node_id);
        }}
        onEditNode={(node: any) => {
          console.log("Edit node:", node);
        }}
        onDeleteNode={(node: any) => {
          console.log("Delete node:", node.node_id);
        }}
      />
    </div>
  );
};

export default MiddleView;
