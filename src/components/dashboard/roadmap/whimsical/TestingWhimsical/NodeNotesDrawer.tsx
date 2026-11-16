import React, { useEffect, useState } from "react";
import { X, FileText, CheckCircle2 } from "lucide-react";
import { WHIMSICAL_COLORS } from "./constants";
import type { MindMapNodeData } from "./types";

interface NodeNotesDrawerProps {
  node: MindMapNodeData | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdateNotes: (nodeId: string, notes: string) => void;
}

export const NodeNotesDrawer: React.FC<NodeNotesDrawerProps> = ({
  node,
  isOpen,
  onClose,
  onUpdateNotes,
}) => {
  const [content, setContent] = useState("");
  const [savedBadge, setSavedBadge] = useState(false);

  useEffect(() => {
    if (node) {
      setContent(node.notes || "");
    }
  }, [node]);

  if (!isOpen || !node) return null;

  const color = WHIMSICAL_COLORS[node.colorId] || WHIMSICAL_COLORS.purple;

  const handleSave = () => {
    onUpdateNotes(node.id, content);
    setSavedBadge(true);
    setTimeout(() => setSavedBadge(false), 1500);
  };

  return (
    <div className="absolute top-0 right-0 h-full w-80 sm:w-96 z-50 bg-[#111827]/95 light:bg-white/95 border-l border-white/10 light:border-slate-200 shadow-2xl backdrop-blur-xl flex flex-col transition-all duration-300 animate-in slide-in-from-right">
      {/* Drawer Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10 light:border-slate-200">
        <div className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: color.accent }}
          />
          <h3 className="font-semibold text-white light:text-slate-900 text-sm truncate max-w-[200px]">
            {node.text}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          {savedBadge && (
            <span className="flex items-center gap-1 text-[11px] text-emerald-400 font-medium">
              <CheckCircle2 size={12} /> Saved
            </span>
          )}
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 light:hover:bg-slate-100 cursor-pointer transition"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Drawer Body */}
      <div className="flex-1 p-4 flex flex-col gap-3 overflow-y-auto">
        <div className="flex items-center gap-1.5 text-xs text-gray-400 light:text-slate-500 font-medium">
          <FileText size={14} />
          <span>Detailed Notes & Markdown</span>
        </div>

        <textarea
          value={content}
          onChange={(e) => {
            setContent(e.target.value);
            onUpdateNotes(node.id, e.target.value);
          }}
          placeholder="Add descriptions, markdown checklists, action items, or links here..."
          className="flex-1 w-full bg-[#1e293b]/50 light:bg-slate-50 text-white light:text-slate-800 p-3 rounded-xl border border-white/10 light:border-slate-200 outline-none focus:ring-2 focus:ring-indigo-500 text-sm resize-none font-sans leading-relaxed"
        />

        <div className="flex justify-between items-center text-[11px] text-gray-400">
          <span>Autosaves in real-time</span>
          <button
            type="button"
            onClick={handleSave}
            className="px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-medium cursor-pointer transition"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

