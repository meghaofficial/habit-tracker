import React, { useEffect, useRef, useState } from "react";
import { Plus, Check, FileText, ChevronRight } from "lucide-react";
import { WHIMSICAL_COLORS } from "./constants";
import type {
  DragState,
  LayoutNode,
  MindMapNodeData,
} from "./types";

interface MindMapNodeProps {
  node: MindMapNodeData;
  layout: LayoutNode;
  isRoot: boolean;
  isSelected: boolean;
  isEditing: boolean;
  isSearchMatch: boolean;
  isCurrentSearchMatch: boolean;
  dragState: DragState;
  onSelect: (nodeId: string) => void;
  onStartEditing: (nodeId: string) => void;
  onStopEditing: () => void;
  onUpdateText: (nodeId: string, newText: string) => void;
  onToggleCheckbox: (nodeId: string) => void;
  onToggleCollapse: (nodeId: string) => void;
  onAddChild: (parentId: string) => void;
  onAddSibling: (siblingId: string) => void;
  onOpenNotes: (nodeId: string) => void;
  onDragStart: (e: React.DragEvent, nodeId: string) => void;
  onDragOver: (e: React.DragEvent, nodeId: string) => void;
  onDrop: (e: React.DragEvent, nodeId: string) => void;
}

export const MindMapNode: React.FC<MindMapNodeProps> = ({
  node,
  layout,
  isRoot,
  isSelected,
  isEditing,
  isSearchMatch,
  isCurrentSearchMatch,
  dragState,
  onSelect,
  onStartEditing,
  onStopEditing,
  onUpdateText,
  onToggleCheckbox,
  onToggleCollapse,
  onAddChild,
  onAddSibling,
  onOpenNotes,
  onDragStart,
  onDragOver,
  onDrop,
}) => {
  const [editText, setEditText] = useState(node.text);
  const inputRef = useRef<HTMLInputElement>(null);
  const color = WHIMSICAL_COLORS[node.colorId] || WHIMSICAL_COLORS.purple;

  useEffect(() => {
    setEditText(node.text);
  }, [node.text]);

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onUpdateText(node.id, editText.trim() || "Untitled");
      onStopEditing();
    } else if (e.key === "Tab") {
      e.preventDefault();
      onUpdateText(node.id, editText.trim() || "Untitled");
      onStopEditing();
      onAddChild(node.id);
    } else if (e.key === "Escape") {
      setEditText(node.text);
      onStopEditing();
    }
  };

  const handleBlur = () => {
    onUpdateText(node.id, editText.trim() || "Untitled");
    onStopEditing();
  };

  // Determine styling based on Whimsical node style & state
  const isDraggingThis = dragState.isDragging && dragState.draggedNodeId === node.id;
  const isDropTarget = dragState.dropTargetId === node.id;
  const hasChildren = node.children && node.children.length > 0;

  // Base card / pill / underline classes
  const getContainerStyle = () => {
    if (isRoot) {
      return {
        background: `linear-gradient(135deg, ${color.accent} 0%, ${color.accent}DD 100%)`,
        color: "#FFFFFF",
        borderColor: color.accent,
        boxShadow: isSelected
          ? `0 0 0 3px rgba(255,255,255,0.8), 0 8px 24px ${color.glow}`
          : `0 4px 16px ${color.glow}`,
      };
    }

    if (node.style === "underline") {
      return {
        background: "transparent",
        borderColor: "transparent",
        color: color.accent,
        boxShadow: isSelected
          ? `0 0 0 2px ${color.accent}`
          : "none",
      };
    }

    return {
      backgroundColor: color.bgDark,
      borderColor: isSelected ? color.accent : color.borderDark,
      boxShadow: isSelected
        ? `0 0 0 2px ${color.accent}, 0 6px 18px ${color.glow}`
        : "0 2px 8px rgba(0,0,0,0.2)",
    };
  };

  const borderRadiusClass = isRoot
    ? "rounded-2xl"
    : node.style === "pill"
    ? "rounded-full"
    : node.style === "underline"
    ? "rounded-none"
    : "rounded-xl";

  return (
    <div
      id={`node-${node.id}`}
      draggable={!isRoot && !isEditing}
      onDragStart={(e) => onDragStart(e, node.id)}
      onDragOver={(e) => onDragOver(e, node.id)}
      onDrop={(e) => onDrop(e, node.id)}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(node.id);
      }}
      onDoubleClick={(e) => {
        e.stopPropagation();
        onStartEditing(node.id);
      }}
      className={`group absolute select-none transition-all duration-150 cursor-pointer ${
        isDraggingThis ? "opacity-30 scale-95" : "opacity-100"
      }`}
      style={{
        left: `${layout.x}px`,
        top: `${layout.y}px`,
        width: `${layout.width}px`,
        minHeight: `${layout.height}px`,
        zIndex: isSelected ? 30 : 10,
      }}
    >
      {/* Node Body Card */}
      <div
        className={`relative w-full h-full flex items-center px-3 py-2 border transition-all ${borderRadiusClass} ${
          isDropTarget ? "ring-2 ring-indigo-400 scale-[1.03]" : ""
        } ${
          isCurrentSearchMatch
            ? "ring-4 ring-amber-400 animate-pulse"
            : isSearchMatch
            ? "ring-2 ring-amber-400/80"
            : ""
        }`}
        style={getContainerStyle()}
      >
        {/* Checkbox for task mode */}
        {node.hasCheckbox && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleCheckbox(node.id);
            }}
            className={`mr-2 w-4 h-4 rounded flex items-center justify-center transition border cursor-pointer ${
              node.completed
                ? "bg-emerald-500 border-emerald-500 text-white"
                : "border-white/40 hover:border-white bg-black/20"
            }`}
          >
            {node.completed && <Check size={12} strokeWidth={3} />}
          </button>
        )}

        {/* Emoji Icon */}
        {node.icon && (
          <span className="mr-2 text-base leading-none select-none">
            {node.icon}
          </span>
        )}

        {/* Text Content / Inline Input */}
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <input
              ref={inputRef}
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={handleBlur}
              className="w-full bg-transparent text-white font-medium outline-none border-b border-white/50 text-sm leading-snug py-0.5"
            />
          ) : (
            <span
              className={`block text-sm truncate font-medium ${
                isRoot
                  ? "font-semibold text-white text-base tracking-wide"
                  : node.completed
                  ? "line-through opacity-60 text-gray-300"
                  : node.style === "underline"
                  ? "text-gray-100"
                  : "text-white"
              }`}
            >
              {node.text}
            </span>
          )}
        </div>

        {/* Notes indicator badge */}
        {node.notes && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenNotes(node.id);
            }}
            className="ml-1.5 text-gray-400 hover:text-white transition"
            title="View notes"
          >
            <FileText size={12} />
          </button>
        )}
      </div>

      {/* Collapse / Expand Badge (At right edge) */}
      {hasChildren && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleCollapse(node.id);
          }}
          className={`absolute -right-3 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center transition shadow-md cursor-pointer ${
            node.collapsed
              ? "px-1.5 py-0.5 rounded-full text-[10px] font-bold text-white bg-indigo-600 hover:bg-indigo-500 hover:scale-110"
              : "w-5 h-5 rounded-full bg-[#1e293b] border border-white/20 text-gray-300 hover:text-white hover:bg-white/10 opacity-0 group-hover:opacity-100"
          }`}
          title={node.collapsed ? "Expand branch" : "Collapse branch"}
        >
          {node.collapsed ? (
            <span>+{node.children.length}</span>
          ) : (
            <ChevronRight size={12} className="rotate-90" />
          )}
        </button>
      )}

      {/* Quick Add Child Handle (+ button on right) */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onAddChild(node.id);
        }}
        title="Add Child (Tab)"
        className={`absolute -right-6 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center shadow-lg transition-all opacity-0 group-hover:opacity-100 hover:scale-125 z-20 cursor-pointer ${
          node.collapsed ? "hidden" : ""
        }`}
      >
        <Plus size={12} strokeWidth={2.5} />
      </button>

      {/* Quick Add Sibling Handle (+ button on bottom, for non-root) */}
      {!isRoot && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onAddSibling(node.id);
          }}
          title="Add Sibling Below (Enter)"
          className="absolute left-1/2 -bottom-5 -translate-x-1/2 w-4 h-4 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center shadow-md transition-all opacity-0 group-hover:opacity-100 hover:scale-125 z-20 cursor-pointer"
        >
          <Plus size={10} strokeWidth={2.5} />
        </button>
      )}
    </div>
  );
};

