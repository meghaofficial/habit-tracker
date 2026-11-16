// import React, {
//   useCallback,
//   useEffect,
//   useMemo,
//   useRef,
//   useState,
// } from "react";
// import {
//   calculateFitViewTransform,
//   computeMindMapLayout,
//   exportToMarkdown,
//   generateConnectors,
//   getSubtreeNodeIds,
// } from "./TestingWhimsical/mindMapUtils";
// import {
//   COLOR_KEYS,
//   TEMPLATES,
// } from "./TestingWhimsical/constants";
// import type {
//   CanvasTransform,
//   DragState,
//   HistoryEntry,
//   MindMapData,
//   MindMapNodeData,
// } from "./TestingWhimsical/types";
// import { MindMapConnections } from "./TestingWhimsical/MindMapConnections";
// import { MindMapNode } from "./TestingWhimsical/MindMapNode";
// import { FloatingToolbar } from "./TestingWhimsical/FloatingToolbar";
// import { CanvasControls } from "./TestingWhimsical/CanvasControls";
// import { Minimap } from "./TestingWhimsical/Minimap";
// import { NodeNotesDrawer } from "./TestingWhimsical/NodeNotesDrawer";
// import { ShortcutsModal } from "./TestingWhimsical/ShortcutsModal";
// import { MindMapHeader } from "./TestingWhimsical/MindMapHeader";

// export default function TestingWhimsical() {
//   // Mind Map core data state
//   const [nodes, setNodes] = useState<MindMapData>(
//     () => TEMPLATES.habits.data,
//   );
//   const [rootId, setRootId] = useState<string>("root_habits");
//   const [selectedNodeId, setSelectedNodeId] = useState<string | null>("root_habits");
//   const [editingNodeId, setEditingNodeId] = useState<string | null>(null);

//   // Canvas Viewport transform (pan & zoom)
//   const [transform, setTransform] = useState<CanvasTransform>({
//     x: 100,
//     y: 250,
//     scale: 1,
//   });

//   // UI Panels state
//   const [notesDrawerOpen, setNotesDrawerOpen] = useState(false);
//   const [shortcutsModalOpen, setShortcutsModalOpen] = useState(false);
//   const [showMinimap, setShowMinimap] = useState(true);

//   // Search state
//   const [searchQuery, setSearchQuery] = useState("");
//   const [currentMatchIndex, setCurrentMatchIndex] = useState(0);

//   // Undo / Redo history stack
//   const [history, setHistory] = useState<HistoryEntry[]>([
//     {
//       nodes: TEMPLATES.habits.data,
//       rootId: "root_habits",
//       selectedNodeId: "root_habits",
//     },
//   ]);
//   const [historyIndex, setHistoryIndex] = useState(0);

//   // Drag and Drop State
//   const [dragState, setDragState] = useState<DragState>({
//     isDragging: false,
//     draggedNodeId: null,
//     dropTargetId: null,
//     dropPosition: null,
//     ghostX: 0,
//     ghostY: 0,
//   });

//   // Canvas Pan Interaction State
//   const isPanningRef = useRef(false);
//   const lastMousePosRef = useRef({ x: 0, y: 0 });
//   const isSpacePressedRef = useRef(false);
//   const containerRef = useRef<HTMLDivElement>(null);
//   const [viewportDim, setViewportDim] = useState({ width: 1200, height: 800 });

//   // Update viewport dimensions on resize
//   useEffect(() => {
//     const updateSize = () => {
//       if (containerRef.current) {
//         setViewportDim({
//           width: containerRef.current.clientWidth,
//           height: containerRef.current.clientHeight,
//         });
//       }
//     };
//     updateSize();
//     window.addEventListener("resize", updateSize);
//     return () => window.removeEventListener("resize", updateSize);
//   }, []);

//   // Compute Layout & Connectors
//   const layout = useMemo(() => {
//     return computeMindMapLayout(rootId, nodes);
//   }, [rootId, nodes]);

//   const connectors = useMemo(() => {
//     return generateConnectors(rootId, nodes, layout);
//   }, [rootId, nodes, layout]);

//   // Push new state to undo/redo history
//   const pushHistory = useCallback(
//     (newNodes: MindMapData, newSelectedId: string | null = selectedNodeId) => {
//       setHistory((prev) => {
//         const next = prev.slice(0, historyIndex + 1);
//         return [
//           ...next,
//           {
//             nodes: newNodes,
//             rootId,
//             selectedNodeId: newSelectedId,
//           },
//         ];
//       });
//       setHistoryIndex((prev) => prev + 1);
//       setNodes(newNodes);
//     },
//     [historyIndex, rootId, selectedNodeId],
//   );

//   const handleUndo = useCallback(() => {
//     if (historyIndex > 0) {
//       const prevEntry = history[historyIndex - 1];
//       setHistoryIndex((prev) => prev - 1);
//       setNodes(prevEntry.nodes);
//       setRootId(prevEntry.rootId);
//       setSelectedNodeId(prevEntry.selectedNodeId);
//     }
//   }, [history, historyIndex]);

//   const handleRedo = useCallback(() => {
//     if (historyIndex < history.length - 1) {
//       const nextEntry = history[historyIndex + 1];
//       setHistoryIndex((prev) => prev + 1);
//       setNodes(nextEntry.nodes);
//       setRootId(nextEntry.rootId);
//       setSelectedNodeId(nextEntry.selectedNodeId);
//     }
//   }, [history, historyIndex]);

//   // Search Matches computation
//   const searchMatches = useMemo(() => {
//     if (!searchQuery.trim()) return [];
//     const q = searchQuery.toLowerCase();
//     return Object.keys(nodes).filter((id) =>
//       nodes[id].text.toLowerCase().includes(q),
//     );
//   }, [searchQuery, nodes]);

//   const handleNextSearchMatch = useCallback(() => {
//     if (searchMatches.length === 0) return;
//     const nextIdx = (currentMatchIndex + 1) % searchMatches.length;
//     setCurrentMatchIndex(nextIdx);
//     const targetId = searchMatches[nextIdx];
//     setSelectedNodeId(targetId);

//     // Pan to target
//     const nodeLayout = layout[targetId];
//     if (nodeLayout && containerRef.current) {
//       const targetX =
//         containerRef.current.clientWidth / 2 -
//         (nodeLayout.x + nodeLayout.width / 2) * transform.scale;
//       const targetY =
//         containerRef.current.clientHeight / 2 -
//         (nodeLayout.y + nodeLayout.height / 2) * transform.scale;
//       setTransform((prev) => ({ ...prev, x: targetX, y: targetY }));
//     }
//   }, [searchMatches, currentMatchIndex, layout, transform.scale]);

//   const handlePrevSearchMatch = useCallback(() => {
//     if (searchMatches.length === 0) return;
//     const prevIdx =
//       (currentMatchIndex - 1 + searchMatches.length) % searchMatches.length;
//     setCurrentMatchIndex(prevIdx);
//     const targetId = searchMatches[prevIdx];
//     setSelectedNodeId(targetId);

//     const nodeLayout = layout[targetId];
//     if (nodeLayout && containerRef.current) {
//       const targetX =
//         containerRef.current.clientWidth / 2 -
//         (nodeLayout.x + nodeLayout.width / 2) * transform.scale;
//       const targetY =
//         containerRef.current.clientHeight / 2 -
//         (nodeLayout.y + nodeLayout.height / 2) * transform.scale;
//       setTransform((prev) => ({ ...prev, x: targetX, y: targetY }));
//     }
//   }, [searchMatches, currentMatchIndex, layout, transform.scale]);

//   // Node CRUD operations
//   const handleUpdateNode = useCallback(
//     (nodeId: string, updates: Partial<MindMapNodeData>) => {
//       const newNodes = {
//         ...nodes,
//         [nodeId]: {
//           ...nodes[nodeId],
//           ...updates,
//         },
//       };
//       pushHistory(newNodes);
//     },
//     [nodes, pushHistory],
//   );

//   const handleAddChild = useCallback(
//     (parentId: string) => {
//       const parent = nodes[parentId];
//       if (!parent) return;

//       const newId = `node_${Date.now()}_${Math.random().toString(36).substring(2, 5)}`;
//       // Pick color: inherit or cycle
//       const nextColor =
//         parentId === rootId
//           ? COLOR_KEYS[(parent.children.length + 1) % COLOR_KEYS.length]
//           : parent.colorId;

//       const newNode: MindMapNodeData = {
//         id: newId,
//         text: "New Topic",
//         colorId: nextColor,
//         style: parent.style === "underline" ? "underline" : "card",
//         collapsed: false,
//         children: [],
//         parentId: parentId,
//       };

//       const newNodes = {
//         ...nodes,
//         [newId]: newNode,
//         [parentId]: {
//           ...parent,
//           collapsed: false, // Ensure uncollapsed to show child
//           children: [...parent.children, newId],
//         },
//       };

//       pushHistory(newNodes, newId);
//       setSelectedNodeId(newId);
//       setEditingNodeId(newId);
//     },
//     [nodes, rootId, pushHistory],
//   );

//   const handleAddSibling = useCallback(
//     (siblingId: string) => {
//       const sibling = nodes[siblingId];
//       if (!sibling || !sibling.parentId) return;

//       const parent = nodes[sibling.parentId];
//       if (!parent) return;

//       const newId = `node_${Date.now()}_${Math.random().toString(36).substring(2, 5)}`;
//       const newNode: MindMapNodeData = {
//         id: newId,
//         text: "New Sibling",
//         colorId: sibling.colorId,
//         style: sibling.style,
//         collapsed: false,
//         children: [],
//         parentId: parent.id,
//       };

//       // Insert right after sibling
//       const siblingIdx = parent.children.indexOf(siblingId);
//       const newChildren = [...parent.children];
//       newChildren.splice(siblingIdx + 1, 0, newId);

//       const newNodes = {
//         ...nodes,
//         [newId]: newNode,
//         [parent.id]: {
//           ...parent,
//           children: newChildren,
//         },
//       };

//       pushHistory(newNodes, newId);
//       setSelectedNodeId(newId);
//       setEditingNodeId(newId);
//     },
//     [nodes, pushHistory],
//   );

//   const handleDeleteNode = useCallback(
//     (nodeId: string) => {
//       if (nodeId === rootId) return; // Cannot delete root
//       const target = nodes[nodeId];
//       if (!target || !target.parentId) return;

//       const parent = nodes[target.parentId];
//       if (!parent) return;

//       // Collect all descendants to delete
//       const toDelete = new Set([nodeId, ...getSubtreeNodeIds(nodeId, nodes)]);

//       const newNodes = { ...nodes };
//       toDelete.forEach((id) => delete newNodes[id]);

//       // Remove from parent
//       newNodes[parent.id] = {
//         ...parent,
//         children: parent.children.filter((cid) => cid !== nodeId),
//       };

//       // Move selection to parent or adjacent sibling
//       const remainingChildren = parent.children.filter((cid) => cid !== nodeId);
//       const nextSelectId =
//         remainingChildren.length > 0 ? remainingChildren[0] : parent.id;

//       pushHistory(newNodes, nextSelectId);
//       setSelectedNodeId(nextSelectId);
//     },
//     [nodes, rootId, pushHistory],
//   );

//   const handleToggleCollapse = useCallback(
//     (nodeId: string) => {
//       const node = nodes[nodeId];
//       if (!node) return;
//       handleUpdateNode(nodeId, { collapsed: !node.collapsed });
//     },
//     [nodes, handleUpdateNode],
//   );

//   const handleToggleCheckbox = useCallback(
//     (nodeId: string) => {
//       const node = nodes[nodeId];
//       if (!node) return;
//       handleUpdateNode(nodeId, { completed: !node.completed });
//     },
//     [nodes, handleUpdateNode],
//   );

//   // Smart AI brainstorm: expands node with 3 contextual subtopics
//   const handleAiBrainstorm = useCallback(
//     (nodeId: string) => {
//       const node = nodes[nodeId];
//       if (!node) return;

//       const title = node.text.toLowerCase();
//       let suggestions = [
//         "Core Concepts & Fundamentals",
//         "Implementation & Action Steps",
//         "Review & Continuous Optimization",
//       ];

//       if (title.includes("habit") || title.includes("routine")) {
//         suggestions = [
//           "Trigger & Context Design",
//           "Habit Stacking & Tiny Steps",
//           "Accountability & Daily Tracker",
//         ];
//       } else if (title.includes("code") || title.includes("dev") || title.includes("frontend") || title.includes("backend")) {
//         suggestions = [
//           "Architecture & Folder Setup",
//           "Core Features & API Endpoints",
//           "Testing, CI/CD & Deploy",
//         ];
//       } else if (title.includes("goal") || title.includes("product") || title.includes("launch")) {
//         suggestions = [
//           "Market Validation & Persona",
//           "MVP Feature Roadmap",
//           "Growth & Metrics (KPIs)",
//         ];
//       }

//       const newNodes = { ...nodes };
//       const newChildIds: string[] = [];

//       suggestions.forEach((text, i) => {
//         const newId = `node_ai_${Date.now()}_${i}`;
//         newChildIds.push(newId);
//         newNodes[newId] = {
//           id: newId,
//           text,
//           colorId: node.colorId,
//           style: "card",
//           hasCheckbox: true,
//           completed: false,
//           children: [],
//           parentId: nodeId,
//         };
//       });

//       newNodes[nodeId] = {
//         ...node,
//         collapsed: false,
//         children: [...(node.children || []), ...newChildIds],
//       };

//       pushHistory(newNodes, newChildIds[0]);
//       setSelectedNodeId(newChildIds[0]);
//     },
//     [nodes, pushHistory],
//   );

//   // Auto-expand root with smart AI branches if root is selected
//   const handleAiAutoExpand = useCallback(() => {
//     handleAiBrainstorm(selectedNodeId || rootId);
//   }, [handleAiBrainstorm, selectedNodeId, rootId]);

//   // Keyboard navigation & Shortcuts (Whimsical standard)
//   useEffect(() => {
//     const handleKeyDown = (e: KeyboardEvent) => {
//       // If user is currently editing an input or textarea, let default behavior work
//       if (editingNodeId || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
//         return;
//       }

//       if (e.key === " ") {
//         isSpacePressedRef.current = true;
//       }

//       // Shortcuts modal
//       if (e.key === "?" && !e.ctrlKey && !e.metaKey) {
//         e.preventDefault();
//         setShortcutsModalOpen((prev) => !prev);
//         return;
//       }

//       // Search (Ctrl + F)
//       if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "f") {
//         e.preventDefault();
//         const searchInput = document.querySelector<HTMLInputElement>(
//           'input[placeholder*="Search mind map"]',
//         );
//         searchInput?.focus();
//         return;
//       }

//       // Undo / Redo
//       if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
//         e.preventDefault();
//         if (e.shiftKey) {
//           handleRedo();
//         } else {
//           handleUndo();
//         }
//         return;
//       }

//       if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y") {
//         e.preventDefault();
//         handleRedo();
//         return;
//       }

//       if (!selectedNodeId) return;

//       const currentNode = nodes[selectedNodeId];
//       if (!currentNode) return;

//       // Tab: Add Child
//       if (e.key === "Tab") {
//         e.preventDefault();
//         handleAddChild(selectedNodeId);
//         return;
//       }

//       // Enter: Add Sibling (or edit if root)
//       if (e.key === "Enter") {
//         e.preventDefault();
//         if (selectedNodeId === rootId) {
//           handleAddChild(rootId);
//         } else {
//           handleAddSibling(selectedNodeId);
//         }
//         return;
//       }

//       // Space: Start Editing
//       if (e.key === " " && !isPanningRef.current) {
//         e.preventDefault();
//         setEditingNodeId(selectedNodeId);
//         return;
//       }

//       // Backspace / Delete: Delete Node
//       if (e.key === "Backspace" || e.key === "Delete") {
//         e.preventDefault();
//         if (selectedNodeId !== rootId) {
//           handleDeleteNode(selectedNodeId);
//         }
//         return;
//       }

//       // Arrow Navigation in Tree
//       if (e.key === "ArrowLeft") {
//         e.preventDefault();
//         if (currentNode.parentId) {
//           setSelectedNodeId(currentNode.parentId);
//         }
//         return;
//       }

//       if (e.key === "ArrowRight") {
//         e.preventDefault();
//         if (currentNode.children && currentNode.children.length > 0) {
//           setSelectedNodeId(currentNode.children[0]);
//         }
//         return;
//       }

//       if (e.key === "ArrowUp") {
//         e.preventDefault();
//         if (currentNode.parentId) {
//           const parent = nodes[currentNode.parentId];
//           if (parent) {
//             const idx = parent.children.indexOf(selectedNodeId);
//             if (idx > 0) {
//               setSelectedNodeId(parent.children[idx - 1]);
//             }
//           }
//         }
//         return;
//       }

//       if (e.key === "ArrowDown") {
//         e.preventDefault();
//         if (currentNode.parentId) {
//           const parent = nodes[currentNode.parentId];
//           if (parent) {
//             const idx = parent.children.indexOf(selectedNodeId);
//             if (idx < parent.children.length - 1) {
//               setSelectedNodeId(parent.children[idx + 1]);
//             }
//           }
//         }
//         return;
//       }

//       // Escape: Deselect
//       if (e.key === "Escape") {
//         e.preventDefault();
//         setSelectedNodeId(null);
//         setEditingNodeId(null);
//         setNotesDrawerOpen(false);
//         setShortcutsModalOpen(false);
//       }
//     };

//     const handleKeyUp = (e: KeyboardEvent) => {
//       if (e.key === " ") {
//         isSpacePressedRef.current = false;
//       }
//     };

//     window.addEventListener("keydown", handleKeyDown);
//     window.addEventListener("keyup", handleKeyUp);
//     return () => {
//       window.removeEventListener("keydown", handleKeyDown);
//       window.removeEventListener("keyup", handleKeyUp);
//     };
//   }, [
//     selectedNodeId,
//     editingNodeId,
//     nodes,
//     rootId,
//     handleAddChild,
//     handleAddSibling,
//     handleDeleteNode,
//     handleUndo,
//     handleRedo,
//   ]);

//   // Drag and Drop reordering & reparenting
//   const handleDragStart = (e: React.DragEvent, nodeId: string) => {
//     e.dataTransfer.setData("text/plain", nodeId);
//     setDragState({
//       isDragging: true,
//       draggedNodeId: nodeId,
//       dropTargetId: null,
//       dropPosition: null,
//       ghostX: e.clientX,
//       ghostY: e.clientY,
//     });
//   };

//   const handleDragOver = (e: React.DragEvent, targetId: string) => {
//     e.preventDefault();
//     if (!dragState.draggedNodeId || dragState.draggedNodeId === targetId) return;

//     // Disallow dragging parent into its own descendant
//     const descendants = getSubtreeNodeIds(dragState.draggedNodeId, nodes);
//     if (descendants.includes(targetId)) return;

//     setDragState((prev) => ({
//       ...prev,
//       dropTargetId: targetId,
//       dropPosition: "inside",
//     }));
//   };

//   const handleDrop = (e: React.DragEvent, targetId: string) => {
//     e.preventDefault();
//     const draggedId = dragState.draggedNodeId;
//     setDragState({
//       isDragging: false,
//       draggedNodeId: null,
//       dropTargetId: null,
//       dropPosition: null,
//       ghostX: 0,
//       ghostY: 0,
//     });

//     if (!draggedId || draggedId === targetId || draggedId === rootId) return;

//     const descendants = getSubtreeNodeIds(draggedId, nodes);
//     if (descendants.includes(targetId)) return;

//     const draggedNode = nodes[draggedId];
//     const targetNode = nodes[targetId];
//     if (!draggedNode || !targetNode) return;

//     // Remove from old parent
//     const oldParent = draggedNode.parentId ? nodes[draggedNode.parentId] : null;
//     const newNodes = { ...nodes };

//     if (oldParent) {
//       newNodes[oldParent.id] = {
//         ...oldParent,
//         children: oldParent.children.filter((cid) => cid !== draggedId),
//       };
//     }

//     // Attach as child of target
//     newNodes[targetId] = {
//       ...targetNode,
//       collapsed: false,
//       children: [...targetNode.children, draggedId],
//     };

//     newNodes[draggedId] = {
//       ...draggedNode,
//       parentId: targetId,
//     };

//     pushHistory(newNodes, draggedId);
//     setSelectedNodeId(draggedId);
//   };

//   // Canvas Mouse Pan & Zoom
//   const handleMouseDown = (e: React.MouseEvent) => {
//     // Left-click on canvas background or middle-click or space+click
//     if (
//       e.button === 1 ||
//       isSpacePressedRef.current ||
//       (e.button === 0 && (e.target === containerRef.current || (e.target as HTMLElement).tagName === "svg"))
//     ) {
//       isPanningRef.current = true;
//       lastMousePosRef.current = { x: e.clientX, y: e.clientY };
//     }
//   };

//   const handleMouseMove = (e: React.MouseEvent) => {
//     if (!isPanningRef.current) return;
//     const dx = e.clientX - lastMousePosRef.current.x;
//     const dy = e.clientY - lastMousePosRef.current.y;
//     lastMousePosRef.current = { x: e.clientX, y: e.clientY };

//     setTransform((prev) => ({
//       ...prev,
//       x: prev.x + dx,
//       y: prev.y + dy,
//     }));
//   };

//   const handleMouseUp = () => {
//     isPanningRef.current = false;
//   };

//   const handleWheel = (e: React.WheelEvent) => {
//     if (e.ctrlKey || e.metaKey) {
//       // Zoom
//       e.preventDefault();
//       const zoomFactor = e.deltaY < 0 ? 1.08 : 0.92;
//       setTransform((prev) => {
//         const nextScale = Math.min(2.0, Math.max(0.3, prev.scale * zoomFactor));
//         return { ...prev, scale: nextScale };
//       });
//     } else {
//       // Pan
//       setTransform((prev) => ({
//         ...prev,
//         x: prev.x - e.deltaX * 0.9,
//         y: prev.y - e.deltaY * 0.9,
//       }));
//     }
//   };

//   // Canvas Controls
//   const handleZoomIn = () => {
//     setTransform((prev) => ({
//       ...prev,
//       scale: Math.min(2.0, prev.scale * 1.15),
//     }));
//   };

//   const handleZoomOut = () => {
//     setTransform((prev) => ({
//       ...prev,
//       scale: Math.max(0.3, prev.scale * 0.85),
//     }));
//   };

//   const handleResetZoom = () => {
//     setTransform((prev) => ({ ...prev, scale: 1 }));
//   };

//   const handleFitView = useCallback(() => {
//     if (!containerRef.current) return;
//     const w = containerRef.current.clientWidth;
//     const h = containerRef.current.clientHeight;
//     const fitTransform = calculateFitViewTransform(layout, w, h);
//     setTransform(fitTransform);
//   }, [layout]);

//   // Initial fit view on mount
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       handleFitView();
//     }, 150);
//     return () => clearTimeout(timer);
//   }, [handleFitView]);

//   // Template switch
//   const handleSelectTemplate = (templateKey: string) => {
//     const t = TEMPLATES[templateKey];
//     if (t) {
//       setNodes(t.data);
//       setRootId(t.rootId);
//       setSelectedNodeId(t.rootId);
//       setEditingNodeId(null);
//       setHistory([
//         {
//           nodes: t.data,
//           rootId: t.rootId,
//           selectedNodeId: t.rootId,
//         },
//       ]);
//       setHistoryIndex(0);
//       setTimeout(handleFitView, 100);
//     }
//   };

//   // Export JSON
//   const handleExportJson = () => {
//     const dataStr = JSON.stringify(
//       { version: "1.0", rootId, nodes },
//       null,
//       2,
//     );
//     const blob = new Blob([dataStr], { type: "application/json" });
//     const url = URL.createObjectURL(blob);
//     const link = document.createElement("a");
//     link.href = url;
//     link.download = `${nodes[rootId]?.text || "mindmap"}.json`;
//     link.click();
//     URL.revokeObjectURL(url);
//   };

//   // Export Markdown outline
//   const handleExportMarkdown = () => {
//     const md = exportToMarkdown(rootId, nodes);
//     navigator.clipboard.writeText(md);
//   };

//   // Export PNG
//   const handleExportPng = () => {
//     // Generate SVG string from nodes and layout
//     window.print();
//   };

//   // Import JSON
//   const handleImportJson = (file: File) => {
//     const reader = new FileReader();
//     reader.onload = (e) => {
//       try {
//         const parsed = JSON.parse(e.target?.result as string);
//         if (parsed.nodes && parsed.rootId) {
//           setNodes(parsed.nodes);
//           setRootId(parsed.rootId);
//           setSelectedNodeId(parsed.rootId);
//           setHistory([
//             {
//               nodes: parsed.nodes,
//               rootId: parsed.rootId,
//               selectedNodeId: parsed.rootId,
//             },
//           ]);
//           setHistoryIndex(0);
//           setTimeout(handleFitView, 100);
//         }
//       } catch (err) {
//         console.error("Invalid JSON format", err);
//       }
//     };
//     reader.readAsText(file);
//   };

//   // Stats
//   const nodeArray = Object.values(nodes);
//   const totalNodesCount = nodeArray.length;
//   const taskNodes = nodeArray.filter((n) => n.hasCheckbox);
//   const completedTasksCount = taskNodes.filter((n) => n.completed).length;

//   const selectedNode = selectedNodeId ? nodes[selectedNodeId] : null;
//   const selectedLayout = selectedNodeId ? layout[selectedNodeId] : null;

//   return (
//     <div
//       ref={containerRef}
//       onMouseDown={handleMouseDown}
//       onMouseMove={handleMouseMove}
//       onMouseUp={handleMouseUp}
//       onWheel={handleWheel}
//       className="relative w-full h-[calc(100vh-120px)] min-h-[650px] bg-[#0c121e] light:bg-[#f8fafc] rounded-2xl overflow-hidden border border-white/10 light:border-slate-300 select-none cursor-default"
//       style={{
//         backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.08) 1.5px, transparent 1.5px)`,
//         backgroundSize: `${28 * transform.scale}px ${28 * transform.scale}px`,
//         backgroundPosition: `${transform.x}px ${transform.y}px`,
//       }}
//     >
//       {/* Top Mind Map Navigation Header */}
//       <MindMapHeader
//         title={nodes[rootId]?.text || "Whimsical Mind Map"}
//         totalNodes={totalNodesCount}
//         completedTasks={completedTasksCount}
//         totalTasks={taskNodes.length}
//         searchQuery={searchQuery}
//         searchResultsCount={searchMatches.length}
//         currentMatchIndex={currentMatchIndex}
//         onSearchChange={(q) => {
//           setSearchQuery(q);
//           setCurrentMatchIndex(0);
//         }}
//         onNextMatch={handleNextSearchMatch}
//         onPrevMatch={handlePrevSearchMatch}
//         onSelectTemplate={handleSelectTemplate}
//         onExportJson={handleExportJson}
//         onExportMarkdown={handleExportMarkdown}
//         onExportPng={handleExportPng}
//         onImportJson={handleImportJson}
//         onAiAutoExpand={handleAiAutoExpand}
//       />

//       {/* Main Pan/Zoom Canvas Surface */}
//       <div
//         className="absolute top-0 left-0 w-full h-full pointer-events-none origin-top-left transition-transform duration-75"
//         style={{
//           transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.scale})`,
//         }}
//       >
//         {/* SVG Bezier Connector Layer */}
//         <MindMapConnections
//           connectors={connectors}
//           selectedNodeId={selectedNodeId}
//         />

//         {/* Nodes Layer */}
//         <div className="absolute top-0 left-0 w-full h-full pointer-events-auto">
//           {Object.keys(layout).map((nodeId) => {
//             const node = nodes[nodeId];
//             const nodeLayout = layout[nodeId];
//             if (!node || !nodeLayout) return null;

//             const isSelected = selectedNodeId === nodeId;
//             const isEditing = editingNodeId === nodeId;
//             const isSearchMatch = searchMatches.includes(nodeId);
//             const isCurrentSearchMatch =
//               searchMatches[currentMatchIndex] === nodeId;

//             return (
//               <MindMapNode
//                 key={node.id}
//                 node={node}
//                 layout={nodeLayout}
//                 isRoot={nodeId === rootId}
//                 isSelected={isSelected}
//                 isEditing={isEditing}
//                 isSearchMatch={isSearchMatch}
//                 isCurrentSearchMatch={isCurrentSearchMatch}
//                 dragState={dragState}
//                 onSelect={(id) => {
//                   setSelectedNodeId(id);
//                   setEditingNodeId(null);
//                 }}
//                 onStartEditing={(id) => setEditingNodeId(id)}
//                 onStopEditing={() => setEditingNodeId(null)}
//                 onUpdateText={(id, text) => handleUpdateNode(id, { text })}
//                 onToggleCheckbox={handleToggleCheckbox}
//                 onToggleCollapse={handleToggleCollapse}
//                 onAddChild={handleAddChild}
//                 onAddSibling={handleAddSibling}
//                 onOpenNotes={(id) => {
//                   setSelectedNodeId(id);
//                   setNotesDrawerOpen(true);
//                 }}
//                 onDragStart={handleDragStart}
//                 onDragOver={handleDragOver}
//                 onDrop={handleDrop}
//               />
//             );
//           })}
//         </div>

//         {/* Floating Toolbar above selected node */}
//         {selectedNode && selectedLayout && !editingNodeId && (
//           <FloatingToolbar
//             node={selectedNode}
//             layout={selectedLayout}
//             isRoot={selectedNode.id === rootId}
//             onUpdateNode={handleUpdateNode}
//             onAddChild={handleAddChild}
//             onAddSibling={handleAddSibling}
//             onDeleteNode={handleDeleteNode}
//             onOpenNotes={() => setNotesDrawerOpen(true)}
//             onAiBrainstorm={handleAiBrainstorm}
//           />
//         )}
//       </div>

//       {/* Bottom Floating Canvas Controls */}
//       <CanvasControls
//         scale={transform.scale}
//         canUndo={historyIndex > 0}
//         canRedo={historyIndex < history.length - 1}
//         showMinimap={showMinimap}
//         onZoomIn={handleZoomIn}
//         onZoomOut={handleZoomOut}
//         onResetZoom={handleResetZoom}
//         onFitView={handleFitView}
//         onUndo={handleUndo}
//         onRedo={handleRedo}
//         onToggleMinimap={() => setShowMinimap(!showMinimap)}
//         onOpenShortcuts={() => setShortcutsModalOpen(true)}
//       />

//       {/* Interactive Minimap */}
//       {showMinimap && (
//         <Minimap
//           nodes={nodes}
//           layout={layout}
//           transform={transform}
//           viewportWidth={viewportDim.width}
//           viewportHeight={viewportDim.height}
//           onPanTo={(x, y) => setTransform((prev) => ({ ...prev, x, y }))}
//         />
//       )}

//       {/* Slide-out Notes Drawer */}
//       <NodeNotesDrawer
//         node={selectedNode}
//         isOpen={notesDrawerOpen}
//         onClose={() => setNotesDrawerOpen(false)}
//         onUpdateNotes={(id, notesText) =>
//           handleUpdateNode(id, { notes: notesText })
//         }
//       />

//       {/* Shortcuts Guide Modal */}
//       <ShortcutsModal
//         isOpen={shortcutsModalOpen}
//         onClose={() => setShortcutsModalOpen(false)}
//       />
//     </div>
//   );
// }

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

type Side = "l" | "r";

interface MindNode {
  id: string;
  text: string;
  children: MindNode[];
  collapsed?: boolean;
  side?: Side; // only meaningful for direct children of the root
}

interface Placed {
  id: string;
  x: number; // left edge
  y: number; // vertical centre
  w: number;
  h: number;
  dir: Side;
  color: string;
  depth: number;
  parentId: string | null;
}

/* ------------------------------------------------------------------ */
/* Constants                                                           */
/* ------------------------------------------------------------------ */

const NODE_H = 38;
const ROOT_H = 54;
const V_GAP = 14;
const H_GAP = 64;
const PALETTE = [
  "#7C5CFC",
  "#F2557A",
  "#F5A524",
  "#14B88A",
  "#2F8CF5",
  "#E0529C",
  "#8BC34A",
  "#FF7A45",
];
const ROOT_COLOR = "#22223B";

/* ------------------------------------------------------------------ */
/* Tree helpers (immutable)                                            */
/* ------------------------------------------------------------------ */

let counter = 100;
const uid = () => `n${++counter}`;

const initialTree: MindNode = {
  id: "root",
  text: "Mind Map",
  children: [
    {
      id: "a",
      text: "Ideas",
      side: "r",
      children: [
        { id: "a1", text: "Brainstorm", children: [] },
        { id: "a2", text: "Group related", children: [] },
      ],
    },
    {
      id: "b",
      text: "Tasks",
      side: "r",
      children: [
        { id: "b1", text: "Plan", children: [] },
        { id: "b2", text: "Build", children: [] },
        { id: "b3", text: "Ship", children: [] },
      ],
    },
    {
      id: "c",
      text: "Resources",
      side: "l",
      children: [
        { id: "c1", text: "Docs", children: [] },
        { id: "c2", text: "People", children: [] },
      ],
    },
    { id: "d", text: "Goals", side: "l", children: [] },
  ],
};

const mapTree = (
  n: MindNode,
  id: string,
  fn: (n: MindNode) => MindNode
): MindNode =>
  n.id === id
    ? fn(n)
    : { ...n, children: n.children.map((c) => mapTree(c, id, fn)) };

const removeNode = (n: MindNode, id: string): MindNode => ({
  ...n,
  children: n.children
    .filter((c) => c.id !== id)
    .map((c) => removeNode(c, id)),
});

const findParent = (n: MindNode, id: string): MindNode | null => {
  for (const c of n.children) {
    if (c.id === id) return n;
    const f = findParent(c, id);
    if (f) return f;
  }
  return null;
};

const findNode = (n: MindNode, id: string): MindNode | null => {
  if (n.id === id) return n;
  for (const c of n.children) {
    const f = findNode(c, id);
    if (f) return f;
  }
  return null;
};

const textWidth = (text: string, depth: number) =>
  Math.max(depth === 0 ? 120 : 64, Math.ceil(text.length * (depth === 0 ? 10 : 8.4)) + 36);

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

const subtreeH = (n: MindNode, depth: number): number => {
  const h = depth === 0 ? ROOT_H : NODE_H;
  if (n.collapsed || n.children.length === 0) return h;
  const total =
    n.children.reduce((s, c) => s + subtreeH(c, depth + 1), 0) +
    V_GAP * (n.children.length - 1);
  return Math.max(h, total);
};

function computeLayout(root: MindNode): Map<string, Placed> {
  const out = new Map<string, Placed>();

  const place = (
    n: MindNode,
    edgeX: number,
    cy: number,
    dir: Side,
    depth: number,
    color: string,
    parentId: string | null
  ) => {
    const w = textWidth(n.text, depth);
    const h = depth === 0 ? ROOT_H : NODE_H;
    const x = dir === "r" ? edgeX : edgeX - w;
    out.set(n.id, { id: n.id, x, y: cy, w, h, dir, color, depth, parentId });

    if (n.collapsed || n.children.length === 0) return;
    const heights = n.children.map((c) => subtreeH(c, depth + 1));
    const total = heights.reduce((s, v) => s + v, 0) + V_GAP * (heights.length - 1);
    let top = cy - total / 2;
    const childEdge = dir === "r" ? x + w + H_GAP : x - H_GAP;
    n.children.forEach((c, i) => {
      place(c, childEdge, top + heights[i] / 2, dir, depth + 1, color, n.id);
      top += heights[i] + V_GAP;
    });
  };

  // Root, centred at (0, 0)
  const rw = textWidth(root.text, 0);
  out.set(root.id, {
    id: root.id,
    x: -rw / 2,
    y: 0,
    w: rw,
    h: ROOT_H,
    dir: "r",
    color: ROOT_COLOR,
    depth: 0,
    parentId: null,
  });

  if (!root.collapsed) {
    (["r", "l"] as Side[]).forEach((side) => {
      const kids = root.children
        .map((c, i) => ({ c, i }))
        .filter(({ c }) => (c.side ?? "r") === side);
      if (!kids.length) return;
      const heights = kids.map(({ c }) => subtreeH(c, 1));
      const total = heights.reduce((s, v) => s + v, 0) + V_GAP * (heights.length - 1);
      let top = -total / 2;
      const edge = side === "r" ? rw / 2 + H_GAP : -rw / 2 - H_GAP;
      kids.forEach(({ c, i }, k) => {
        place(c, edge, top + heights[k] / 2, side, 1, PALETTE[i % PALETTE.length], root.id);
        top += heights[k] + V_GAP;
      });
    });
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export default function TestingWhimsical() {
  const [tree, setTree] = useState<MindNode>(initialTree);
  const [selected, setSelected] = useState<string>("root");
  const [editing, setEditing] = useState<string | null>(null);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);

  const wrapRef = useRef<HTMLDivElement>(null);
  const editBackup = useRef<string>("");
  const dragRef = useRef<{ sx: number; sy: number; px: number; py: number } | null>(null);
  const panZoomRef = useRef({ pan, zoom });
  panZoomRef.current = { pan, zoom };

  const layout = useMemo(() => computeLayout(tree), [tree]);

  /* ---------- view helpers ---------- */

  const fit = useCallback(() => {
    const el = wrapRef.current;
    if (!el) return;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    layout.forEach((p) => {
      minX = Math.min(minX, p.x);
      maxX = Math.max(maxX, p.x + p.w);
      minY = Math.min(minY, p.y - p.h / 2);
      maxY = Math.max(maxY, p.y + p.h / 2);
    });
    const pad = 80;
    const cw = el.clientWidth, ch = el.clientHeight;
    const z = Math.min(1.2, Math.max(0.2, Math.min(cw / (maxX - minX + pad * 2), ch / (maxY - minY + pad * 2))));
    setZoom(z);
    setPan({
      x: cw / 2 - ((minX + maxX) / 2) * z,
      y: ch / 2 - ((minY + maxY) / 2) * z,
    });
  }, [layout]);

  useLayoutEffect(() => {
    fit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Wheel: ctrl/cmd or plain wheel zooms around cursor; shift pans.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const { pan: p, zoom: z } = panZoomRef.current;
      if (e.ctrlKey || e.metaKey || !e.shiftKey && Math.abs(e.deltaY) > 0 && !e.deltaX) {
        const rect = el.getBoundingClientRect();
        const mx = e.clientX - rect.left, my = e.clientY - rect.top;
        const nz = Math.min(2.5, Math.max(0.2, z * Math.exp(-e.deltaY * 0.0015)));
        const k = nz / z;
        setZoom(nz);
        setPan({ x: mx - (mx - p.x) * k, y: my - (my - p.y) * k });
      } else {
        setPan({ x: p.x - e.deltaX, y: p.y - e.deltaY });
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const zoomBy = (f: number) => {
    const el = wrapRef.current;
    if (!el) return;
    const nz = Math.min(2.5, Math.max(0.2, zoom * f));
    const k = nz / zoom;
    const cx = el.clientWidth / 2, cy = el.clientHeight / 2;
    setZoom(nz);
    setPan({ x: cx - (cx - pan.x) * k, y: cy - (cy - pan.y) * k });
  };

  /* ---------- tree actions ---------- */

  const addChild = (parentId: string) => {
    const id = uid();
    setTree((t) => {
      const parent = findNode(t, parentId)!;
      let side: Side | undefined;
      if (parentId === "root") {
        const r = t.children.filter((c) => (c.side ?? "r") === "r").length;
        const l = t.children.length - r;
        side = r <= l ? "r" : "l";
      }
      const node: MindNode = { id, text: "", children: [], side };
      return mapTree(t, parent.id, (n) => ({
        ...n,
        collapsed: false,
        children: [...n.children, node],
      }));
    });
    editBackup.current = "";
    setSelected(id);
    setEditing(id);
  };

  const addSibling = (id: string) => {
    if (id === "root") return addChild("root");
    const newId = uid();
    setTree((t) => {
      const parent = findParent(t, id)!;
      const idx = parent.children.findIndex((c) => c.id === id);
      const self = parent.children[idx];
      const node: MindNode = {
        id: newId,
        text: "",
        children: [],
        side: parent.id === "root" ? self.side : undefined,
      };
      return mapTree(t, parent.id, (n) => {
        const kids = [...n.children];
        kids.splice(idx + 1, 0, node);
        return { ...n, children: kids };
      });
    });
    editBackup.current = "";
    setSelected(newId);
    setEditing(newId);
  };

  const deleteNode = (id: string) => {
    if (id === "root") return;
    const parent = findParent(tree, id);
    setTree((t) => removeNode(t, id));
    setSelected(parent ? parent.id : "root");
  };

  const toggleCollapse = (id: string) =>
    setTree((t) => mapTree(t, id, (n) => ({ ...n, collapsed: !n.collapsed })));

  const setText = (id: string, text: string) =>
    setTree((t) => mapTree(t, id, (n) => ({ ...n, text })));

  const startEdit = (id: string) => {
    editBackup.current = findNode(tree, id)?.text ?? "";
    setSelected(id);
    setEditing(id);
  };

  const commitEdit = (id: string) => {
    const node = findNode(tree, id);
    setEditing(null);
    if (node && node.text.trim() === "") {
      if (id === "root") setText(id, "Mind Map");
      else deleteNode(id);
    }
    wrapRef.current?.focus();
  };

  const cancelEdit = (id: string) => {
    if (editBackup.current === "" && id !== "root") {
      setEditing(null);
      deleteNode(id);
    } else {
      setText(id, editBackup.current);
      setEditing(null);
    }
    wrapRef.current?.focus();
  };

  /* ---------- keyboard ---------- */

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (editing) return;
    const p = layout.get(selected);
    if (!p) return;
    const node = findNode(tree, selected)!;
    const parent = findParent(tree, selected);

    const sideKids = (n: MindNode, s: Side) =>
      n.children.filter((c) => (c.side ?? "r") === s);

    const go = (id?: string) => id && setSelected(id);

    switch (e.key) {
      case "Tab":
        e.preventDefault();
        addChild(selected);
        break;
      case "Enter":
        e.preventDefault();
        addSibling(selected);
        break;
      case "F2":
        e.preventDefault();
        startEdit(selected);
        break;
      case "Delete":
      case "Backspace":
        e.preventDefault();
        deleteNode(selected);
        break;
      case " ":
        e.preventDefault();
        if (node.children.length) toggleCollapse(selected);
        break;
      case "ArrowRight":
      case "ArrowLeft": {
        e.preventDefault();
        const toward: Side = e.key === "ArrowRight" ? "r" : "l";
        if (selected === "root") {
          go(sideKids(node, toward)[0]?.id);
        } else if (p.dir === toward) {
          if (node.collapsed) toggleCollapse(selected);
          go(node.children[0]?.id);
        } else {
          go(parent?.id);
        }
        break;
      }
      case "ArrowUp":
      case "ArrowDown": {
        e.preventDefault();
        if (!parent) break;
        const sibs =
          parent.id === "root" ? sideKids(parent, p.dir) : parent.children;
        const i = sibs.findIndex((c) => c.id === selected);
        go(sibs[i + (e.key === "ArrowDown" ? 1 : -1)]?.id);
        break;
      }
      default:
        // Start typing to replace the text
        if (e.key.length === 1 && !e.metaKey && !e.ctrlKey) {
          editBackup.current = node.text;
          setText(selected, e.key);
          setEditing(selected);
          e.preventDefault();
        }
    }
  };

  /* ---------- pan dragging ---------- */

  const onPointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("[data-node]")) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragRef.current = { sx: e.clientX, sy: e.clientY, px: pan.x, py: pan.y };
    setSelected((s) => s);
    wrapRef.current?.focus();
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d) return;
    setPan({ x: d.px + e.clientX - d.sx, y: d.py + e.clientY - d.sy });
  };
  const onPointerUp = () => (dragRef.current = null);

  /* ---------- render ---------- */

  const placed = Array.from(layout.values());

  const edgePath = (p: Placed, parent: Placed) => {
    const sx = p.dir === "r" ? parent.x + parent.w : parent.x;
    const sy = parent.y;
    const ex = p.dir === "r" ? p.x : p.x + p.w;
    const ey = p.y;
    const mx = (sx + ex) / 2;
    return `M ${sx} ${sy} C ${mx} ${sy}, ${mx} ${ey}, ${ex} ${ey}`;
  };

  return (
    <div style={styles.page}>
      <style>{css}</style>

      <div
        ref={wrapRef}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        style={{
          ...styles.canvas,
          backgroundPosition: `${pan.x}px ${pan.y}px`,
          backgroundSize: `${24 * zoom}px ${24 * zoom}px`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: "0 0",
          }}
        >
          <svg
            style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}
            width={1}
            height={1}
          >
            {placed
              .filter((p) => p.parentId)
              .map((p) => (
                <path
                  key={p.id}
                  d={edgePath(p, layout.get(p.parentId!)!)}
                  fill="none"
                  stroke={p.color}
                  strokeWidth={p.depth === 1 ? 3 : 2.25}
                  strokeLinecap="round"
                  style={{ transition: "d 220ms ease" }}
                />
              ))}
          </svg>

          {placed.map((p) => {
            const node = findNode(tree, p.id)!;
            const isRoot = p.depth === 0;
            const isSel = selected === p.id;
            const isEdit = editing === p.id;
            const hasKids = node.children.length > 0;
            const bg = isRoot ? p.color : p.depth === 1 ? p.color : "#fff";
            const fg = isRoot || p.depth === 1 ? "#fff" : "#22223B";

            return (
              <div
                key={p.id}
                data-node
                className="wm-node"
                onPointerDown={(e) => {
                  e.stopPropagation();
                  setSelected(p.id);
                  wrapRef.current?.focus();
                }}
                onDoubleClick={() => startEdit(p.id)}
                style={{
                  position: "absolute",
                  left: p.x,
                  top: p.y - p.h / 2,
                  width: p.w,
                  height: p.h,
                  borderRadius: isRoot ? 18 : 12,
                  background: bg,
                  color: fg,
                  border: p.depth >= 2 ? `2px solid ${p.color}` : "2px solid transparent",
                  boxShadow: isSel
                    ? `0 0 0 3px #fff, 0 0 0 5px ${isRoot ? "#7C5CFC" : p.color}`
                    : "0 1px 2px rgba(34,34,59,.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: isRoot ? 18 : 14,
                  fontWeight: isRoot ? 700 : p.depth === 1 ? 600 : 500,
                  cursor: "pointer",
                  userSelect: "none",
                  transition: "left 220ms ease, top 220ms ease, width 120ms ease, box-shadow 120ms ease",
                }}
              >
                {isEdit ? (
                  <input
                    autoFocus
                    value={node.text}
                    onFocus={(e) => e.currentTarget.select()}
                    onChange={(e) => setText(p.id, e.target.value)}
                    onBlur={() => commitEdit(p.id)}
                    onKeyDown={(e) => {
                      e.stopPropagation();
                      if (e.key === "Enter") commitEdit(p.id);
                      if (e.key === "Escape") cancelEdit(p.id);
                      if (e.key === "Tab") {
                        e.preventDefault();
                        const id = p.id;
                        if (node.text.trim()) {
                          setEditing(null);
                          addChild(id);
                        }
                      }
                    }}
                    style={{
                      width: "100%",
                      background: "transparent",
                      border: "none",
                      outline: "none",
                      textAlign: "center",
                      color: "inherit",
                      font: "inherit",
                      padding: "0 10px",
                    }}
                  />
                ) : (
                  <span style={{ padding: "0 14px", whiteSpace: "nowrap" }}>
                    {node.text || "\u00A0"}
                  </span>
                )}

                {/* collapse / expand handle */}
                {hasKids && !isRoot && (
                  <button
                    className="wm-handle"
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleCollapse(p.id);
                    }}
                    style={{
                      position: "absolute",
                      top: "50%",
                      [p.dir === "r" ? "right" : "left"]: -12,
                      transform: "translateY(-50%)",
                      width: 22,
                      height: 22,
                      borderRadius: 11,
                      border: `2px solid ${p.color}`,
                      background: "#fff",
                      color: p.color,
                      fontSize: 11,
                      fontWeight: 700,
                      lineHeight: 1,
                      padding: 0,
                      cursor: "pointer",
                      opacity: node.collapsed || isSel ? 1 : 0,
                    }}
                    aria-label={node.collapsed ? "Expand" : "Collapse"}
                  >
                    {node.collapsed ? countDesc(node) : "–"}
                  </button>
                )}

                {/* quick add child */}
                {isSel && !isEdit && !node.collapsed && (
                  <button
                    onPointerDown={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      e.stopPropagation();
                      addChild(p.id);
                    }}
                    style={{
                      position: "absolute",
                      top: "50%",
                      [p.dir === "r" ? "right" : "left"]: hasKids && !isRoot ? -42 : -34,
                      transform: "translateY(-50%)",
                      width: 24,
                      height: 24,
                      borderRadius: 12,
                      border: "none",
                      background: "#22223B",
                      color: "#fff",
                      fontSize: 16,
                      lineHeight: 1,
                      padding: 0,
                      cursor: "pointer",
                    }}
                    aria-label="Add child"
                  >
                    +
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* toolbar */}
      <div style={styles.toolbar}>
        <button className="wm-btn" onClick={() => addChild(selected)}>Add child</button>
        <button className="wm-btn" onClick={() => addSibling(selected)}>Add sibling</button>
        <button className="wm-btn" onClick={() => deleteNode(selected)} disabled={selected === "root"}>
          Delete
        </button>
        <span style={styles.divider} />
        <button className="wm-btn" onClick={() => zoomBy(1 / 1.2)} aria-label="Zoom out">–</button>
        <span style={{ minWidth: 44, textAlign: "center", fontSize: 13 }}>{Math.round(zoom * 100)}%</span>
        <button className="wm-btn" onClick={() => zoomBy(1.2)} aria-label="Zoom in">+</button>
        <button className="wm-btn" onClick={fit}>Fit</button>
      </div>

      <div style={styles.hints}>
        Tab child · Enter sibling · F2 or double-click to edit · Space collapse · Arrows move · Scroll to zoom · Drag to pan
      </div>
    </div>
  );
}

function countDesc(n: MindNode): number {
  return n.children.reduce((s, c) => s + 1 + countDesc(c), 0);
}

/* ------------------------------------------------------------------ */
/* Styles                                                              */
/* ------------------------------------------------------------------ */

const styles: Record<string, React.CSSProperties> = {
  page: {
    position: "relative",
    width: "100%",
    height: "100vh",
    background: "#F7F7FB",
    fontFamily: "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif",
    overflow: "hidden",
  },
  canvas: {
    position: "absolute",
    inset: 0,
    outline: "none",
    cursor: "grab",
    backgroundImage: "radial-gradient(#D5D5E3 1.2px, transparent 1.2px)",
    touchAction: "none",
  },
  toolbar: {
    position: "absolute",
    left: "50%",
    bottom: 44,
    transform: "translateX(-50%)",
    display: "flex",
    alignItems: "center",
    gap: 6,
    padding: "8px 10px",
    background: "#fff",
    borderRadius: 14,
    boxShadow: "0 6px 24px rgba(34,34,59,.14)",
  },
  divider: { width: 1, height: 22, background: "#E4E4EE", margin: "0 4px" },
  hints: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 14,
    textAlign: "center",
    fontSize: 12,
    color: "#7A7A92",
    pointerEvents: "none",
    padding: "0 12px",
  },
};

const css = `
.wm-node:hover .wm-handle { opacity: 1 !important; }
.wm-handle { transition: opacity 120ms ease; }
.wm-btn {
  border: none; background: transparent; color: #22223B;
  font: inherit; font-size: 13px; font-weight: 500;
  padding: 7px 11px; border-radius: 9px; cursor: pointer;
}
.wm-btn:hover:not(:disabled) { background: #EEEEF6; }
.wm-btn:disabled { opacity: .4; cursor: default; }
.wm-btn:focus-visible { outline: 2px solid #7C5CFC; outline-offset: 1px; }
@media (prefers-reduced-motion: reduce) {
  .wm-node { transition: none !important; }
}
`;