import React from "react";
import {
  ZoomIn,
  ZoomOut,
  Maximize2,
  Undo2,
  Redo2,
  HelpCircle,
  Map,
} from "lucide-react";

interface CanvasControlsProps {
  scale: number;
  canUndo: boolean;
  canRedo: boolean;
  showMinimap: boolean;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom: () => void;
  onFitView: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onToggleMinimap: () => void;
  onOpenShortcuts: () => void;
}

export const CanvasControls: React.FC<CanvasControlsProps> = ({
  scale,
  canUndo,
  canRedo,
  showMinimap,
  onZoomIn,
  onZoomOut,
  onResetZoom,
  onFitView,
  onUndo,
  onRedo,
  onToggleMinimap,
  onOpenShortcuts,
}) => {
  const percentage = Math.round(scale * 100);

  return (
    <div className="absolute bottom-5 left-5 z-30 flex items-center gap-1.5 bg-[#182030]/90 light:bg-white/90 text-white light:text-slate-800 p-1.5 rounded-2xl shadow-xl border border-white/10 light:border-slate-200 backdrop-blur-md select-none">
      {/* Undo / Redo */}
      <div className="flex items-center gap-1 pr-1 border-r border-white/10 light:border-slate-200">
        <button
          type="button"
          onClick={onUndo}
          disabled={!canUndo}
          title="Undo (Ctrl+Z)"
          className="p-1.5 rounded-xl hover:bg-white/10 light:hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition"
        >
          <Undo2 size={15} />
        </button>
        <button
          type="button"
          onClick={onRedo}
          disabled={!canRedo}
          title="Redo (Ctrl+Y / Ctrl+Shift+Z)"
          className="p-1.5 rounded-xl hover:bg-white/10 light:hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition"
        >
          <Redo2 size={15} />
        </button>
      </div>

      {/* Zoom Out */}
      <button
        type="button"
        onClick={onZoomOut}
        title="Zoom Out (Ctrl -)"
        className="p-1.5 rounded-xl hover:bg-white/10 light:hover:bg-slate-100 cursor-pointer transition"
      >
        <ZoomOut size={15} />
      </button>

      {/* Zoom percentage button -> reset */}
      <button
        type="button"
        onClick={onResetZoom}
        title="Reset Zoom to 100%"
        className="px-2 py-1 text-xs font-semibold rounded-lg hover:bg-white/10 light:hover:bg-slate-100 cursor-pointer transition min-w-[50px] text-center"
      >
        {percentage}%
      </button>

      {/* Zoom In */}
      <button
        type="button"
        onClick={onZoomIn}
        title="Zoom In (Ctrl +)"
        className="p-1.5 rounded-xl hover:bg-white/10 light:hover:bg-slate-100 cursor-pointer transition"
      >
        <ZoomIn size={15} />
      </button>

      <div className="w-[1px] h-4 bg-white/10 light:bg-slate-200 mx-0.5" />

      {/* Fit to View */}
      <button
        type="button"
        onClick={onFitView}
        title="Fit All Nodes in View"
        className="p-1.5 rounded-xl hover:bg-white/10 light:hover:bg-slate-100 cursor-pointer transition flex items-center gap-1 text-xs font-medium"
      >
        <Maximize2 size={15} />
        <span className="hidden sm:inline">Fit</span>
      </button>

      {/* Minimap toggle */}
      <button
        type="button"
        onClick={onToggleMinimap}
        title={showMinimap ? "Hide Minimap" : "Show Minimap"}
        className={`p-1.5 rounded-xl transition cursor-pointer ${
          showMinimap
            ? "bg-indigo-600 text-white"
            : "hover:bg-white/10 light:hover:bg-slate-100 text-gray-300 light:text-slate-600"
        }`}
      >
        <Map size={15} />
      </button>

      {/* Keyboard Shortcuts Help */}
      <button
        type="button"
        onClick={onOpenShortcuts}
        title="Keyboard Shortcuts (?)"
        className="p-1.5 rounded-xl hover:bg-white/10 light:hover:bg-slate-100 text-gray-400 hover:text-white cursor-pointer transition"
      >
        <HelpCircle size={15} />
      </button>
    </div>
  );
};
