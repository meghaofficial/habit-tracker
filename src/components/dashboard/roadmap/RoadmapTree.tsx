import { useEffect, useState, useRef, useLayoutEffect } from "react";
import type { RoadmapItem } from "./types";
import CreationForm from "./components/CreationForm";
import { ChevronRight, ChevronDown } from "lucide-react";
import IconPickerModal from "./components/IconPickerModal";
import { useParams } from "react-router-dom";
import { roadmapApi } from "../../../api/roadmap.api";

const DEFAULT_ACCENT = "#38bdf8";

export default function RoadmapTree() {
  const params = useParams();
  const [root, setRoot] = useState<RoadmapItem | null>(null);
  const [rootFormOpen, setRootFormOpen] = useState(true);
  const [expanded, setExpanded] = useState<string[]>([]);

  const [selectedIcon, setSelectedIcon] = useState("🚀");
  const [childIcons, setChildIcons] = useState<Record<string, string>>({});
  const [iconPickerOpen, setIconPickerOpen] = useState(false);
  const [activeIconParentId, setActiveIconParentId] = useState<string | null>(
    null,
  );
  const [loading, setLoading] = useState(false);

  const toggleValue = (
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    id: string,
  ) => {
    setter((prev) =>
      prev.includes(id) ? prev.filter((value) => value !== id) : [...prev, id],
    );
  };

  const addChildLocally = (
    node: RoadmapItem,
    child: RoadmapItem,
  ): RoadmapItem => ({
    ...node,
    nodes:
      node._id === child.parent_id
        ? [...node.nodes, child]
        : node.nodes.map((item) => addChildLocally(item, child)),
  });

  const createChild = (parent: RoadmapItem, child: RoadmapItem) => {
    const newNode: RoadmapItem = {
      ...child,
      icon: childIcons[parent._id] || "🚀",
      parent_id: parent._id,
      type: child.type ?? "roadmap",
      nodes: [],
    };

    setRoot((current) =>
      current ? addChildLocally(current, newNode) : current,
    );

    setChildIcons((prev) => {
      const updated = { ...prev };
      delete updated[parent._id];
      return updated;
    });

    setExpanded((prev) =>
      prev.includes(parent._id) ? prev : [...prev, parent._id],
    );
  };

  const fetchFullRoadmap = async () => {
    if (!params?.roadmapID) return;
    setLoading(true);

    try {
      const response = await roadmapApi.getFullRoadmapByID(params?.roadmapID);

      if (response?.success) {
        const {
          _id,
          title,
          description,
          icon,
          total_nodes_count,
          completed_nodes_count,
          status,
          accent_color,
          category,
          nodes,
          type,
          parent_id,
          points,
        } = response?.roadmap;
        setRoot({
          _id,
          title,
          description,
          icon,
          total_nodes_count,
          completed_nodes_count,
          status,
          accent_color,
          category,
          type,
          parent_id,
          points,
          nodes,
        });
      }
    } catch (error) {
      console.error("Failed to fetch full roadmap:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchFullRoadmap();
  }, [params]);

  // SEPARATION
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);
  const [activeFormType, setActiveFormType] = useState<
    "edit" | "create" | null
  >(null);
  const [activeParent, setActiveParent] = useState<RoadmapItem | null>(null);
  const [formTop, setFormTop] = useState(16);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const updateFormPosition = (nodeId = activeNodeId) => {
    if (!nodeId || !containerRef.current) return;
    const nodeEl = containerRef.current.querySelector(
      `[data-node-id="${nodeId}"]`,
    ) as HTMLElement | null;

    if (nodeEl && containerRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect();
      const nodeRect = nodeEl.getBoundingClientRect();
      const relativeTop = nodeRect.top - containerRect.top;
      setFormTop(Math.max(16, relativeTop));
    }
  };

  useLayoutEffect(() => {
    updateFormPosition();
  }, [activeNodeId, expanded]);

  useEffect(() => {
    const handleResize = () => updateFormPosition();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [activeNodeId]);

  const openFormForNode = (
    nodeId: string,
    formType: "edit" | "create",
    parent: RoadmapItem | null,
    targetEl?: HTMLElement | null,
  ) => {
    setActiveNodeId(nodeId);
    setActiveFormType(formType);
    setActiveParent(parent);

    const nodeElement =
      targetEl?.closest("[data-node-id]") ||
      (containerRef.current?.querySelector(
        `[data-node-id="${nodeId}"]`,
      ) as HTMLElement | null);

    if (nodeElement && containerRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect();
      const nodeRect = nodeElement.getBoundingClientRect();
      const relativeTop = nodeRect.top - containerRect.top;
      setFormTop(Math.max(16, relativeTop));
    }
  };

  const findNode = (
    node: RoadmapItem | null,
    id: string,
  ): RoadmapItem | null => {
    if (!node) return null;

    if (node._id === id) return node;

    for (const child of node.nodes || []) {
      const result = findNode(child, id);
      if (result) return result;
    }

    return null;
  };

  const renderNode = (
    node: RoadmapItem,
    parent: RoadmapItem | null,
    depth: number,
  ): React.ReactNode => {
    const isExpanded = expanded.includes(node._id);

    // FOR SEPARATION
    const isActive = activeNodeId === node._id;
    const accent = node.accent_color || DEFAULT_ACCENT;

    return (
      <div key={node._id} className="min-w-0">
        {/* Compact node card */}
        {loading ? (
          <div className="w-80 rounded-2xl h-30 bg-gray-500/20 animate-pulse"></div>
        ) : (
          <>
            <article
              data-node-id={node._id}
              className="w-[min(100%,250px)] overflow-hidden rounded-xl bg-[#1d1d1d]"
              style={{
                border: `1px solid ${isActive ? accent : "rgba(255,255,255,0.1)"}`,
                boxShadow: isActive ? `0 0 0 1px ${accent}30` : "none",
              }}
            >
              <div className="flex items-start justify-between px-4 py-3.5">
                <div className="flex items-center gap-3">
                  <span className="shrink-0 text-lg">{node.icon || "🚀"}</span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          openFormForNode(node._id, "edit", parent, e.currentTarget);
                        }}
                        className="block max-w-30 truncate text-left text-[12px] font-semibold text-white hover:text-indigo-300"
                      >
                        {node.title || "Untitled node"}
                      </button>

                      {node.category && (
                        <span className="inline-flex rounded-full border border-white/10 px-1 py-0.2 text-[10px] text-gray-400">
                          {node.category}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center">
                  {node.type === "roadmap" && (
                    <button
                      type="button"
                      onClick={() => toggleValue(setExpanded, node._id)}
                      aria-label={
                        isExpanded ? "Collapse children" : "Expand children"
                      }
                      className="shrink-0 rounded-md p-1.5 text-gray-300 hover:bg-white/10"
                    >
                      <span className="text-lg">
                        {isExpanded ? (
                          <ChevronDown size={13} />
                        ) : (
                          <ChevronRight size={13} />
                        )}
                      </span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={(e) => {
                      if (isActive) {
                        setActiveNodeId(null);
                        setActiveFormType(null);
                        setActiveParent(null);
                      } else {
                        openFormForNode(node._id, "edit", parent, e.currentTarget);
                      }
                    }}
                    className={`shrink-0 rounded-md py-0.5 px-1.5 text-sm ${isActive
                        ? "text-white"
                        : "text-gray-500 hover:bg-white/10 hover:text-white"
                      }`}
                  >
                    {isActive ? "×" : "⋮"}
                  </button>
                </div>
              </div>

              {/* Add child */}
              <div className="flex items-center justify-between border-t border-white/6 px-4 py-2">
                {node.type === "roadmap" ? (
                  <span className="text-[10px] text-gray-500">
                    {node?.nodes?.length || 0} child
                    {(node?.nodes?.length || 0) !== 1 ? "ren" : ""}
                  </span>
                ) : (
                  <span className="text-[10px] text-gray-500">
                    {node?.points?.length || 0} point
                    {(node?.points?.length || 0) !== 1 ? "s" : ""}
                  </span>
                )}
                {node.type === "roadmap" && (
                  <button
                    type="button"
                    onClick={(e) => {
                      openFormForNode(node._id, "create", node, e.currentTarget);
                    }}
                    className="rounded-md text-[11px] text-indigo-300 hover:bg-indigo-500/10"
                  >
                    + Add child
                  </button>
                )}
              </div>
            </article>

            {/* Nested children, sequentially */}
            {isExpanded && node.nodes.length > 0 && (
              <div className="ml-4 mt-3 space-y-4 border-l border-white/10 pl-4 sm:ml-6 sm:pl-5">
                {node.nodes.map((child) => (
                  <div key={child._id} className="relative">
                    <div className="absolute -left-4 top-5 w-4 border-t border-white/10 sm:-left-5 sm:w-5" />
                    {renderNode(child, node, depth + 1)}
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen relative bg-[#111111] text-white">
      <div className="w-full">
        {root && (
          <div className="flex items-center justify-between gap-3 absolute right-0 -top-18">
            <button
              type="button"
              onClick={() =>
                setExpanded((prev) =>
                  prev.includes(root._id)
                    ? prev.filter((id) => id !== root._id)
                    : [...prev, root._id],
                )
              }
              className="rounded-lg border border-white/10 px-3 py-2 text-xs text-gray-300 hover:bg-white/5 "
            >
              {expanded.includes(root._id)
                ? "Collapse children"
                : "Expand children"}
            </button>
          </div>
        )}

        {!root ? (
          <div className="max-w-101.25 rounded-2xl border border-white/10 bg-[#1d1d1d] p-4">
            <div className="mb-3 text-sm font-medium">
              <span
                className="text-lg cursor-pointer"
                onClick={() => setIconPickerOpen(true)}
              >
                {selectedIcon || "🚀"}
              </span>
              <span className="ml-1">Create root node</span>
            </div>

            {rootFormOpen && (
              <CreationForm
                parentId={null}
                parentName={null}
                selectedIcon={selectedIcon}
                onCreated={(item) => {
                  setRoot({
                    ...item,
                    icon: selectedIcon,
                    type: item.type ?? "roadmap",
                    nodes: [],
                  });
                  setRootFormOpen(false);
                }}
                onCancel={() => setRootFormOpen(false)}
                fetchFullRoadmap={fetchFullRoadmap}
                setActiveNodeId={setActiveNodeId}
              />
            )}
            {!rootFormOpen && (
              <button
                type="button"
                onClick={() => setRootFormOpen(true)}
                className="text-xs text-indigo-300"
              >
                + Open root form
              </button>
            )}
          </div>
        ) : (
          <>
            <div
              ref={containerRef}
              className="relative min-h-screen bg-[#111111] text-white overflow-x-hidden hide-scrollbar pb-60"
            >
              {/* Nodes layer */}
              <div className="z-10 p-4">
                {renderNode(root, null, 0)}
              </div>

              {/* Form panel */}
              <div
                style={{ top: `${formTop}px` }}
                className={`absolute right-4 z-50 w-105 max-w-[calc(100vw-320px)] max-h-[85vh] flex flex-col rounded-2xl border border-white/10 bg-[#171717] shadow-2xl transition-[transform,opacity] duration-300 ease-in-out ${activeNodeId
                    ? "translate-x-0 opacity-100 pointer-events-auto"
                    : "translate-x-full opacity-0 pointer-events-none"
                  }`}
              >
                {activeNodeId && (
                  <div className="flex h-full flex-col overflow-y-auto">
                    {/* Header */}
                    <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 shrink-0">
                      <div>
                        <h2 className="text-sm font-semibold text-white">
                          {activeFormType === "edit"
                            ? "Edit node"
                            : "Create child node"}
                        </h2>
                        <p className="mt-1 text-xs text-gray-500">
                          {activeFormType === "edit"
                            ? findNode(root, activeNodeId)?.title
                            : activeParent?.title}
                        </p>
                      </div>

                      <button
                        onClick={() => {
                          setActiveNodeId(null);
                          setActiveFormType(null);
                          setActiveParent(null);
                        }}
                        className="rounded-lg p-2 text-gray-400 hover:bg-white/10"
                      >
                        ✕
                      </button>
                    </div>

                    {/* Your existing CreationForm conditions */}
                    {/* Form content */}
                    <div className="flex-1 overflow-y-auto p-5">
                      {/* EDIT NODE */}
                      {activeFormType === "edit" && activeNodeId && (
                        <CreationForm
                          key={activeNodeId}
                          parentId={activeParent?._id ?? null}
                          parentName={activeParent?.title ?? null}
                          initialData={findNode(root, activeNodeId)!}
                          selectedIcon={
                            findNode(root, activeNodeId)?.icon || "🚀"
                          }
                          onCreated={(updated) => {
                            setRoot((current) => {
                              if (!current) return current;

                              const update = (
                                item: RoadmapItem,
                              ): RoadmapItem => ({
                                ...item,
                                ...(item._id === updated._id
                                  ? {
                                      ...updated,
                                      nodes: item.nodes,
                                    }
                                  : {}),
                                nodes: (item.nodes || []).map(update),
                              });

                              return update(current);
                            });

                            setActiveNodeId(null);
                            setActiveFormType(null);
                            setActiveParent(null);
                          }}
                          onCancel={() => {
                            setActiveNodeId(null);
                            setActiveFormType(null);
                            setActiveParent(null);
                          }}
                          fetchFullRoadmap={fetchFullRoadmap}
                          setActiveNodeId={setActiveNodeId}
                        />
                      )}

                      {/* CREATE CHILD NODE */}
                      {activeFormType === "create" && activeParent && (
                        <>
                          {/* Icon selection */}
                          <div className="mb-4 flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setActiveIconParentId(activeParent._id);
                                setIconPickerOpen(true);
                              }}
                              className="flex size-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-xl hover:bg-white/10"
                            >
                              {childIcons[activeParent._id] || "🚀"}
                            </button>

                            <span className="text-xs text-gray-400">
                              Choose child icon
                            </span>
                          </div>

                          <CreationForm
                            key={`new-${activeParent._id}`}
                            parentId={activeParent._id}
                            parentName={activeParent.title}
                            selectedIcon={childIcons[activeParent._id] || "🚀"}
                            onCreated={(child) => {
                              createChild(activeParent, child);

                              setActiveNodeId(null);
                              setActiveFormType(null);
                              setActiveParent(null);
                            }}
                            onCancel={() => {
                              setActiveNodeId(null);
                              setActiveFormType(null);
                              setActiveParent(null);
                            }}
                            fetchFullRoadmap={fetchFullRoadmap}
                            setActiveNodeId={setActiveNodeId}
                          />
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </>
        )}

        {iconPickerOpen && (
          <IconPickerModal
            selectedIcon={
              activeIconParentId === null
                ? selectedIcon
                : childIcons[activeIconParentId] || "🚀"
            }
            onSelect={(icon) => {
              if (activeIconParentId === null) {
                setSelectedIcon(icon);
              } else {
                setChildIcons((prev) => ({
                  ...prev,
                  [activeIconParentId]: icon,
                }));
              }

              setIconPickerOpen(false);
              setActiveIconParentId(null);
            }}
            onClose={() => {
              setIconPickerOpen(false);
              setActiveIconParentId(null);
            }}
          />
        )}
      </div>
    </div>
  );
}
