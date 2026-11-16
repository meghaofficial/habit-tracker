import React, { useState } from "react";
import {
  CheckSquare,
  Square,
  Smile,
  FileText,
  Plus,
  Trash2,
  Sparkles,
  Layers,
  Minus,
} from "lucide-react";
import { COLOR_KEYS, POPULAR_EMOJIS, WHIMSICAL_COLORS } from "./constants";
import type { LayoutNode, MindMapNodeData, NodeStyle } from "./types";

interface FloatingToolbarProps {
  node: MindMapNodeData;
  layout: LayoutNode;
  isRoot: boolean;
  onUpdateNode: (nodeId: string, updates: Partial<MindMapNodeData>) => void;
  onAddChild: (parentId: string) => void;
  onAddSibling: (siblingId: string) => void;
  onDeleteNode: (nodeId: string) => void;
  onOpenNotes: (nodeId: string) => void;
  onAiBrainstorm: (nodeId: string) => void;
}

export const FloatingToolbar: React.FC<FloatingToolbarProps> = ({
  node,
  layout,
  isRoot,
  onUpdateNode,
  onAddChild,
  onAddSibling,
  onDeleteNode,
  onOpenNotes,
  onAiBrainstorm,
}) => {
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  // Position toolbar right above the node
  const toolbarTop = layout.y - 48;
  const toolbarLeft = layout.x + layout.width / 2;

  const currentColor = WHIMSICAL_COLORS[node.colorId] || WHIMSICAL_COLORS.purple;

  const styles: { id: NodeStyle; label: string; icon: React.ReactNode }[] = [
    {
      id: "card",
      label: "Card",
      icon: <div className="w-3.5 h-3 border border-current rounded-sm" />,
    },
    {
      id: "pill",
      label: "Pill",
      icon: <div className="w-4 h-2.5 border border-current rounded-full" />,
    },
    {
      id: "underline",
      label: "Line",
      icon: <Minus size={14} className="stroke-[2.5]" />,
    },
  ];

  return (
    <div
      className="absolute z-40 transform -translate-x-1/2 flex items-center gap-1 bg-[#1e293b]/95 dark:bg-[#0f172a]/95 light:bg-white text-white light:text-slate-800 px-2 py-1 rounded-full shadow-2xl border border-white/15 light:border-slate-300 backdrop-blur-md transition-all duration-150 animate-in fade-in zoom-in-95 pointer-events-auto"
      style={{
        top: `${toolbarTop}px`,
        left: `${toolbarLeft}px`,
      }}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Color Picker trigger */}
      <div className="relative">
        <button
          type="button"
          onClick={() => {
            setShowColorPicker(!showColorPicker);
            setShowEmojiPicker(false);
          }}
          title="Change Color"
          className="w-6 h-6 rounded-full flex items-center justify-center p-0.5 hover:scale-110 transition cursor-pointer"
          style={{ backgroundColor: currentColor.accent }}
        >
          <div className="w-2 h-2 rounded-full bg-white/80" />
        </button>

        {/* Color Palette Popover */}
        {showColorPicker && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-[#1e293b] light:bg-white p-2 rounded-xl shadow-xl border border-white/10 light:border-slate-200 flex items-center gap-1.5 z-50">
            {COLOR_KEYS.map((key) => {
              const c = WHIMSICAL_COLORS[key];
              const isSelected = node.colorId === key;
              return (
                <button
                  key={key}
                  type="button"
                  title={c.name}
                  onClick={() => {
                    onUpdateNode(node.id, { colorId: key });
                    setShowColorPicker(false);
                  }}
                  className={`w-6 h-6 rounded-full transition-transform cursor-pointer ${
                    isSelected ? "ring-2 ring-white scale-110" : "hover:scale-110 opacity-80 hover:opacity-100"
                  }`}
                  style={{ backgroundColor: c.accent }}
                />
              );
            })}
          </div>
        )}
      </div>

      <div className="w-[1px] h-4 bg-white/15 light:bg-slate-300 mx-0.5" />

      {/* Style switch */}
      <div className="flex items-center gap-0.5 bg-black/20 light:bg-slate-100 p-0.5 rounded-full">
        {styles.map((s) => (
          <button
            key={s.id}
            type="button"
            title={`${s.label} Style`}
            onClick={() => onUpdateNode(node.id, { style: s.id })}
            className={`p-1.5 rounded-full text-xs transition cursor-pointer ${
              node.style === s.id
                ? "bg-white/20 light:bg-white text-white light:text-slate-900 shadow-sm"
                : "text-gray-400 hover:text-white light:hover:text-black"
            }`}
          >
            {s.icon}
          </button>
        ))}
      </div>

      <div className="w-[1px] h-4 bg-white/15 light:bg-slate-300 mx-0.5" />

      {/* Checkbox toggle */}
      <button
        type="button"
        title={node.hasCheckbox ? "Remove task checkbox" : "Add task checkbox"}
        onClick={() =>
          onUpdateNode(node.id, {
            hasCheckbox: !node.hasCheckbox,
            completed: false,
          })
        }
        className={`p-1.5 rounded-full transition cursor-pointer ${
          node.hasCheckbox
            ? "text-emerald-400 bg-emerald-500/15"
            : "text-gray-300 hover:text-white light:text-slate-600 light:hover:text-black hover:bg-white/10 light:hover:bg-slate-100"
        }`}
      >
        {node.hasCheckbox ? <CheckSquare size={14} /> : <Square size={14} />}
      </button>

      {/* Emoji Picker trigger */}
      <div className="relative">
        <button
          type="button"
          title="Add Icon/Emoji"
          onClick={() => {
            setShowEmojiPicker(!showEmojiPicker);
            setShowColorPicker(false);
          }}
          className={`p-1.5 rounded-full transition cursor-pointer ${
            node.icon
              ? "text-amber-400 bg-amber-500/15"
              : "text-gray-300 hover:text-white light:text-slate-600 light:hover:text-black hover:bg-white/10 light:hover:bg-slate-100"
          }`}
        >
          {node.icon ? (
            <span className="text-xs leading-none">{node.icon}</span>
          ) : (
            <Smile size={14} />
          )}
        </button>

        {showEmojiPicker && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-[#1e293b] light:bg-white p-2.5 rounded-xl shadow-xl border border-white/10 light:border-slate-200 grid grid-cols-6 gap-1.5 z-50 w-52">
            <button
              type="button"
              onClick={() => {
                onUpdateNode(node.id, { icon: undefined });
                setShowEmojiPicker(false);
              }}
              className="col-span-6 text-[11px] py-1 text-gray-400 hover:text-white hover:bg-white/10 rounded cursor-pointer mb-1 border-b border-white/10"
            >
              None (Remove Icon)
            </button>
            {POPULAR_EMOJIS.map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => {
                  onUpdateNode(node.id, { icon: emoji });
                  setShowEmojiPicker(false);
                }}
                className="w-7 h-7 flex items-center justify-center text-base hover:bg-white/15 light:hover:bg-slate-100 rounded cursor-pointer transition hover:scale-125"
              >
                {emoji}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Notes trigger */}
      <button
        type="button"
        title="Open Notes & Details"
        onClick={() => onOpenNotes(node.id)}
        className={`p-1.5 rounded-full transition cursor-pointer relative ${
          node.notes
            ? "text-indigo-400 bg-indigo-500/20"
            : "text-gray-300 hover:text-white light:text-slate-600 light:hover:text-black hover:bg-white/10 light:hover:bg-slate-100"
        }`}
      >
        <FileText size={14} />
        {node.notes && (
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-indigo-500" />
        )}
      </button>

      {/* AI Brainstorm smart subtopics */}
      <button
        type="button"
        title="AI Brainstorm Subtopics"
        onClick={() => onAiBrainstorm(node.id)}
        className="p-1.5 rounded-full text-purple-400 hover:text-purple-300 hover:bg-purple-500/20 transition cursor-pointer"
      >
        <Sparkles size={14} />
      </button>

      <div className="w-[1px] h-4 bg-white/15 light:bg-slate-300 mx-0.5" />

      {/* Add Child (Tab) */}
      <button
        type="button"
        title="Add Subtopic (Tab)"
        onClick={() => onAddChild(node.id)}
        className="flex items-center gap-1 text-[11px] px-2 py-1 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium cursor-pointer transition"
      >
        <Plus size={12} />
        <span>Child</span>
      </button>

      {/* Add Sibling (Enter) - only for non-root */}
      {!isRoot && (
        <button
          type="button"
          title="Add Sibling (Enter)"
          onClick={() => onAddSibling(node.id)}
          className="flex items-center gap-1 text-[11px] px-2 py-1 rounded-full bg-white/10 light:bg-slate-200 hover:bg-white/20 light:hover:bg-slate-300 text-gray-200 light:text-slate-800 font-medium cursor-pointer transition"
        >
          <Layers size={12} />
          <span>Sibling</span>
        </button>
      )}

      {/* Delete (Backspace) - only for non-root */}
      {!isRoot && (
        <button
          type="button"
          title="Delete Node (Delete/Backspace)"
          onClick={() => onDeleteNode(node.id)}
          className="p-1.5 rounded-full text-red-400 hover:text-red-300 hover:bg-red-500/20 transition cursor-pointer"
        >
          <Trash2 size={13} />
        </button>
      )}
    </div>
  );
};

