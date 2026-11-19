import {
  useEffect,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { Zap, BookOpen, Check, GripVertical, Flag } from "lucide-react";
import type { Roadmap, RoadmapNode } from "../../../../staticData";
import { motion, Reorder, useDragControls } from "framer-motion";

const RoadmapTree = ({
  roadmap,
  setActiveNodeID,
}: {
  roadmap: Roadmap;
  setActiveNodeID: Dispatch<SetStateAction<string>>;
}) => {
  // const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const nodes = roadmap?.nodes || [];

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

  // Reordering logic

  const [orderedNodes, setOrderedNodes] = useState<RoadmapNode[]>(nodes);

  const [draggedNodeID, setDraggedNodeID] = useState<string | null>(null);
  const [highlightedNodeID, setHighlightedNodeID] = useState<string | null>(
    null,
  );

  const draggedIndexRef = useRef<number>(-1);

  useEffect(() => {
    setOrderedNodes(nodes);
  }, [nodes]);

  const canDragNode = (status: string) => status === "pending";

  const handleReorder = (newOrder: RoadmapNode[]) => {
    const draggedID = draggedNodeID;

    if (draggedID) {
      const newIndex = newOrder.findIndex((node) => node.node_id === draggedID);

      const oldIndex = draggedIndexRef.current;

      // Highlight the node next to the dragged node
      if (newIndex > oldIndex) {
        setHighlightedNodeID(newOrder[newIndex - 1]?.node_id ?? null);
      } else if (newIndex < oldIndex) {
        setHighlightedNodeID(newOrder[newIndex + 1]?.node_id ?? null);
      }

      draggedIndexRef.current = newIndex;
    }

    setOrderedNodes(newOrder);
  };

  const handleNodeDragStart = (nodeID: string) => {
    const index = orderedNodes.findIndex((node) => node.node_id === nodeID);

    draggedIndexRef.current = index;
    setDraggedNodeID(nodeID);
  };

  const handleNodeDragEnd = () => {
    setDraggedNodeID(null);
    setHighlightedNodeID(null);
    draggedIndexRef.current = -1;

    // Persist the new order here when your API is ready.
    // onReorderNodes?.(orderedNodes);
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
        <Reorder.Group
          axis="y"
          values={orderedNodes}
          onReorder={handleReorder}
          className="relative z-10 flex flex-col gap-5 list-none p-0 m-0"
        >
          {orderedNodes.map((node: RoadmapNode, index) => {
            const progress = index === 0 ? 100 : index === 1 ? 50 : 0;
            const status = getNodeStatus(progress);
            const styles = getNodeStyles(status);

            // const isLeft = nodeSides.get(node.node_id) ?? true;
            const isLeft = index % 2 === 0;

            const isDraggable = canDragNode(status);
            const isDragging = draggedNodeID === node.node_id;
            const isHighlighted = highlightedNodeID === node.node_id;

            const Icon = BookOpen;

            return (
              <SortableNode
                key={node.node_id}
                node={node}
                disabled={!isDraggable}
                onDragStart={() => handleNodeDragStart(node.node_id)}
                onDragEnd={handleNodeDragEnd}
              >
                {(startDrag) => (
                  <div className="relative grid grid-cols-[1fr_40px_1fr] items-center min-h-37.5">
                    {/* Node Card */}
                    <motion.div
                      layout="position"
                      animate={{
                        opacity: isDragging ? 0.6 : 1,
                        scale: isDragging ? 1.02 : 1,
                      }}
                      className={`
                relative
                ${isLeft ? "col-start-1" : "col-start-3"}
                ${styles.border}
                ${styles.glow}
                border rounded-xl bg-[#12131d] p-3
                cursor-pointer transition-colors duration-200
              `}
                      // onMouseEnter={() => setHoveredNode(node.node_id)}
                      // onMouseLeave={() => setHoveredNode(null)}
                      onClick={() => setActiveNodeID(node.node_id)}
                    >
                      {/* Drag Handle */}
                      <button
                        type="button"
                        onPointerDown={(e) => {
                          e.stopPropagation();

                          if (isDraggable) {
                            startDrag(e);
                          }
                        }}
                        onClick={(e) => e.stopPropagation()}
                        title={
                          isDraggable
                            ? "Drag to reorder"
                            : "Only not-started nodes can be reordered"
                        }
                        className={`
                  absolute right-2 top-2 z-30
                  p-1.5 rounded-lg bg-[#1c1c29]
                  border border-white/10 transition-colors
                  ${
                    isDraggable
                      ? "text-gray-400 hover:text-violet-300 cursor-grab active:cursor-grabbing"
                      : "text-gray-600 cursor-not-allowed opacity-50"
                  }
                `}
                      >
                        <GripVertical size={15} />
                      </button>

                      <div className="flex gap-3">
                        {/* Icon */}
                        <div
                          className={`
                    w-10 h-10 shrink-0 rounded-lg
                    flex items-center justify-center
                    border border-white/10 ${styles.icon}
                  `}
                        >
                          <Icon size={20} />
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0 pr-5">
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
                                className={`h-full rounded-full ${styles.progress}`}
                                style={{ width: `${progress}%` }}
                              />
                            </div>

                            <span className="text-[11px] font-medium text-white">
                              {progress}%
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>

                    {/* Central Circle */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                      <motion.div
                        animate={{
                          scale: isHighlighted ? 1.45 : 1,
                          boxShadow: isHighlighted
                            ? "0 0 0 6px rgba(139,92,246,0.2), 0 0 22px rgba(139,92,246,0.9)"
                            : "0 0 0 0px rgba(139,92,246,0)",
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 22,
                        }}
                        className={`
                  w-5 h-5 rounded-full
                  flex items-center justify-center border-2
                  ${
                    isHighlighted
                      ? "bg-violet-500 border-violet-300"
                      : status === "completed"
                        ? "bg-emerald-500 border-emerald-400"
                        : status === "in-progress"
                          ? "bg-violet-600 border-violet-400"
                          : "bg-[#101018] border-gray-300"
                  }
                `}
                      >
                        {isHighlighted ? (
                          <Check size={12} className="text-white" />
                        ) : status === "completed" ? (
                          <Check size={12} className="text-white" />
                        ) : status === "in-progress" ? (
                          <Zap size={12} className="text-white" />
                        ) : null}
                      </motion.div>
                    </div>

                    {/* Horizontal Connection */}
                    <div
                      className={`
                absolute top-1/2 h-[2px]
                ${isHighlighted ? "bg-violet-400" : "bg-violet-400/50"}
                ${isLeft ? "left-[calc(50%-20px)] w-5" : "left-1/2 w-5"}
              `}
                    />
                  </div>
                )}
              </SortableNode>
            );
          })}
        </Reorder.Group>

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

interface SortableNodeProps {
  node: RoadmapNode;
  disabled: boolean;
  children: (startDrag: (e: React.PointerEvent) => void) => React.ReactNode;
  onDragStart: () => void;
  onDragEnd: () => void;
}

const SortableNode = ({
  node,
  disabled,
  children,
  onDragStart,
  onDragEnd,
}: SortableNodeProps) => {
  const controls = useDragControls();

  return (
    <Reorder.Item
      value={node}
      drag="y"
      dragListener={false}
      dragControls={controls}
      layout="position"
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      whileDrag={{
        scale: 1.02,
        zIndex: 50,
        boxShadow: "0 12px 35px rgba(139,92,246,0.2)",
      }}
      transition={{
        layout: {
          type: "spring",
          stiffness: 320,
          damping: 30,
          mass: 0.8,
        },
      }}
      className="relative list-none"
      style={{
        touchAction: "pan-y",
      }}
    >
      {children((e) => {
        if (!disabled) {
          controls.start(e);
        }
      })}
    </Reorder.Item>
  );
};

export default RoadmapTree;
