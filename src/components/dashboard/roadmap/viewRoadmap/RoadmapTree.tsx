import { useState, type Dispatch, type SetStateAction } from "react";
import {
  Globe,
  Code,
  Layout,
  Cpu,
  Zap,
  GitBranch,
  Box,
  Server,
  Database,
  Shield,
  CheckCircle,
  Cloud,
  BookOpen,
  Check,
  GripVertical,
  Pencil,
  Trash2,
  Flag,
} from "lucide-react";
import type { Roadmap, RoadmapNode } from "../../../../staticData";

const iconMap = {
  globe: Globe,
  code: Code,
  layout: Layout,
  cpu: Cpu,
  zap: Zap,
  "git-branch": GitBranch,
  box: Box,
  server: Server,
  database: Database,
  shield: Shield,
  "check-circle": CheckCircle,
  cloud: Cloud,
};

const RoadmapTree = ({
  roadmap,
  setActiveNodeID,
  onEditNode,
  onDeleteNode,
  onNodeClick,
}: {
  roadmap: Roadmap;
  setActiveNodeID: Dispatch<SetStateAction<string>>;
  onEditNode: any;
  onDeleteNode: any;
  onNodeClick: any;
}) => {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const nodes = roadmap?.nodes || [];

  // const getProgress = (tasks = []) => {
  //   if (!tasks.length) return 0;

  //   const completed = tasks.filter(
  //     (task) => task.completed
  //   ).length;

  //   return Math.round((completed / tasks.length) * 100);
  // };

  const getNodeStatus = (progress: any) => {
    if (progress === 100) return "completed";
    if (progress > 0) return "in-progress";
    return "pending";
  };

  const getNodeStyles = (status: any) => {
    switch (status) {
      case "completed":
        return {
          border: "border-emerald-500/70",
          glow: "shadow-[0_0_20px_rgba(16,185,129,0.12)]",
          progress: "bg-emerald-400",
          icon: "bg-emerald-500/20 text-emerald-400",
        };

      case "in-progress":
        return {
          border: "border-blue-500/80",
          glow: "shadow-[0_0_22px_rgba(59,130,246,0.2)]",
          progress: "bg-gradient-to-r from-blue-500 to-sky-400",
          icon: "bg-blue-500/20 text-blue-400",
        };

      default:
        return {
          border: "border-violet-400/30",
          glow: "hover:shadow-[0_0_18px_rgba(139,92,246,0.12)]",
          progress: "bg-violet-500",
          icon: "bg-violet-500/20 text-violet-400",
        };
    }
  };

  return (
    <div className="relative w-full hide-scrollbar overflow-y-auto py-5 px-10 h-[calc(100vh-180px)]">
      {/* Background Dots */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage: "radial-gradient(#777 0.6px, transparent 0.6px)",
          backgroundSize: "18px 18px",
        }}
      />

      <div className="relative max-w-5xl mx-auto">
        {/* START */}
        <div className="flex justify-center relative z-20 mb-5">
          <div className="flex items-center gap-2 px-5 py-1.5 rounded-full border border-violet-400/70 bg-[#211936] text-xs font-semibold text-white shadow-[0_0_12px_rgba(139,92,246,0.2)]">
            <span className="text-violet-300">▶</span>
            START
          </div>
        </div>

        {/* Central Line */}
        <div className="absolute left-1/2 top-4 bottom-5 w-0.5 -translate-x-1/2 bg-linear-to-b from-violet-500 via-violet-400/60 to-violet-600 z-0" />

        {/* Nodes */}
        <div className="relative z-10 flex flex-col gap-5">
          {nodes.map((node: RoadmapNode, index) => {
            // const progress = getProgress(node.tasks);
            const progress = index === 0 ? 100 : index === 1 ? 50 : 0;
            const status = getNodeStatus(progress);
            const styles = getNodeStyles(status);
            const isLeft = index % 2 === 0;

            // const Icon =
            //   iconMap[node.node_icon] || BookOpen;
            const Icon = BookOpen;

            return (
              <div
                key={node.node_id}
                className="relative grid grid-cols-[1fr_40px_1fr] items-center min-h-37.5"
              >
                {/* Node Card */}
                <div
                  className={`
                    relative
                    ${isLeft ? "col-start-1" : "col-start-3"}
                    ${styles.border}
                    ${styles.glow}
                    border
                    rounded-xl
                    bg-[#12131d]
                    p-3
                    cursor-pointer
                    transition-all duration-300
                    hover:-translate-y-0.5
                  `}
                  onMouseEnter={() =>
                    // setHoveredNode(node.node_id)
                    setHoveredNode("node-02")
                  }
                  onMouseLeave={() => setHoveredNode(null)}
                  onClick={() => setActiveNodeID(node.node_id)}
                >
                  {/* Hover Actions */}
                  {hoveredNode === node.node_id && (
                    <div
                      className="absolute right-2 top-2 flex items-center gap-1 bg-[#1c1c29] border border-white/10 rounded-lg p-1 z-30"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        className="p-1 hover:bg-white/10 rounded text-gray-400"
                        title="Reorder"
                      >
                        <GripVertical size={14} />
                      </button>

                      <button
                        onClick={() => onEditNode?.(node)}
                        className="p-1 hover:bg-white/10 rounded text-gray-400 hover:text-white"
                        title="Edit"
                      >
                        <Pencil size={14} />
                      </button>

                      <button
                        onClick={() => onDeleteNode?.(node)}
                        className="p-1 hover:bg-red-500/10 rounded text-gray-400 hover:text-red-400"
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  )}

                  <div className="flex gap-3">
                    {/* Icon */}
                    <div
                      className={`
                        w-10 h-10 shrink-0 rounded-lg
                        flex items-center justify-center
                        border border-white/10
                        ${styles.icon}
                      `}
                    >
                      <Icon size={20} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[12px] font-semibold text-white">
                        {node.node_name}
                      </h3>

                      <p className="text-[11px] text-gray-300 mt-1">
                        {node.tasks?.length || 0} tasks
                      </p>

                      <p className="text-[10px] text-gray-400 mt-2 leading-relaxed line-clamp-1">
                        {node.node_description}
                      </p>

                      {/* Progress */}
                      <div className="flex items-center gap-2 mt-3">
                        <div className="flex-1 h-1.5 rounded-full bg-gray-700/70 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${styles.progress} transition-all duration-500`}
                            style={{ width: `${progress}%` }}
                          />
                        </div>

                        <span className="text-[11px] font-medium text-white">
                          {progress}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Connector */}
                <div className="absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 z-20">
                  <div
                    className={`
                      w-5 h-5 rounded-full
                      flex items-center justify-center
                      border-2
                      ${
                        status === "completed"
                          ? "bg-emerald-500 border-emerald-400"
                          : status === "in-progress"
                            ? "bg-violet-600 border-violet-400"
                            : "bg-[#101018] border-gray-300"
                      }
                    `}
                  >
                    {status === "completed" && (
                      <Check size={12} className="text-white" />
                    )}

                    {status === "in-progress" && (
                      <Zap size={12} className="text-white" />
                    )}
                  </div>
                </div>

                {/* Horizontal Connection */}
                <div
                  className={`
                    absolute top-1/2 h-[2px] bg-violet-400/50
                    ${isLeft ? "left-[calc(50%-20px)] w-5" : "left-1/2 w-5"}
                  `}
                />
              </div>
            );
          })}
        </div>

        {/* FINISH */}
        <div className="relative z-20 flex justify-center mt-6">
          <div className="flex items-center gap-2 px-5 py-1.5 rounded-full border border-violet-400/70 bg-[#211936] text-xs font-semibold text-white shadow-[0_0_12px_rgba(139,92,246,0.2)]">
            <Flag size={13} className="text-violet-400" />
            FINISH
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoadmapTree;
