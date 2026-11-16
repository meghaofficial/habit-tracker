import React from "react";
import { X, Keyboard } from "lucide-react";

interface ShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ShortcutsModal: React.FC<ShortcutsModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const shortcuts = [
    { key: "Tab", desc: "Add child node to selection" },
    { key: "Enter", desc: "Add sibling node below" },
    { key: "Shift + Enter", desc: "Add sibling node above" },
    { key: "Space or Enter", desc: "Edit node text" },
    { key: "Escape", desc: "Finish editing / Deselect" },
    { key: "Arrow Keys", desc: "Navigate between nodes in tree" },
    { key: "Backspace / Del", desc: "Delete selected node" },
    { key: "Ctrl + Z", desc: "Undo last change" },
    { key: "Ctrl + Y", desc: "Redo change" },
    { key: "Ctrl + F", desc: "Search nodes" },
    { key: "Space + Drag", desc: "Pan canvas freely" },
    { key: "Mouse Wheel", desc: "Zoom in and out" },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#1e293b] light:bg-white text-white light:text-slate-900 rounded-2xl shadow-2xl border border-white/10 light:border-slate-200 p-6 flex flex-col gap-4 animate-in zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 light:border-slate-200 pb-3">
          <div className="flex items-center gap-2">
            <Keyboard className="text-indigo-400" size={20} />
            <h2 className="text-base font-semibold">Whimsical Shortcuts</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-gray-400 hover:text-white light:hover:text-black cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-2.5 max-h-[60vh] overflow-y-auto pr-1">
          {shortcuts.map((sc, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-2 rounded-xl bg-white/5 light:bg-slate-50 border border-white/5 light:border-slate-100 text-xs"
            >
              <span className="text-gray-300 light:text-slate-600 font-medium">
                {sc.desc}
              </span>
              <kbd className="px-2 py-1 bg-black/40 light:bg-slate-200 text-indigo-300 light:text-indigo-700 rounded-md font-mono text-[11px] font-semibold border border-white/10 light:border-slate-300">
                {sc.key}
              </kbd>
            </div>
          ))}
        </div>

        <div className="text-[11px] text-gray-400 text-center pt-2 border-t border-white/10">
          Tip: Whimsical lets you build entire trees in seconds without touching the mouse!
        </div>
      </div>
    </div>
  );
};

