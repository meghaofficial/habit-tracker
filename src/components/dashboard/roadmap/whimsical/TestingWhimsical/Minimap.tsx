import React, { useRef } from "react";
import { WHIMSICAL_COLORS } from "./constants";
import type { CanvasTransform, LayoutMap, MindMapData } from "./types";

interface MinimapProps {
  nodes: MindMapData;
  layout: LayoutMap;
  transform: CanvasTransform;
  viewportWidth: number;
  viewportHeight: number;
  onPanTo: (x: number, y: number) => void;
}

export const Minimap: React.FC<MinimapProps> = ({
  nodes,
  layout,
  transform,
  viewportWidth,
  viewportHeight,
  onPanTo,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const layoutNodes = Object.values(layout);

  if (layoutNodes.length === 0) return null;

  // Determine bounding box of all nodes
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  layoutNodes.forEach((n) => {
    minX = Math.min(minX, n.x);
    minY = Math.min(minY, n.y);
    maxX = Math.max(maxX, n.x + n.width);
    maxY = Math.max(maxY, n.y + n.height);
  });

  const mapPadding = 120;
  minX -= mapPadding;
  minY -= mapPadding;
  maxX += mapPadding;
  maxY += mapPadding;

  const worldWidth = Math.max(800, maxX - minX);
  const worldHeight = Math.max(600, maxY - minY);

  // Minimap pixel dimensions
  const minimapWidth = 180;
  const minimapHeight = 120;

  const scaleX = minimapWidth / worldWidth;
  const scaleY = minimapHeight / worldHeight;
  const miniScale = Math.min(scaleX, scaleY);

  // Viewport rectangle in world space
  const viewWorldX = -transform.x / transform.scale;
  const viewWorldY = -transform.y / transform.scale;
  const viewWorldW = viewportWidth / transform.scale;
  const viewWorldH = viewportHeight / transform.scale;

  // Convert to minimap pixel coordinates
  const vpRectX = (viewWorldX - minX) * miniScale;
  const vpRectY = (viewWorldY - minY) * miniScale;
  const vpRectW = viewWorldW * miniScale;
  const vpRectH = viewWorldH * miniScale;

  const handleMinimapClick = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const targetWorldX = minX + clickX / miniScale;
    const targetWorldY = minY + clickY / miniScale;

    // Center viewport at target world coordinates
    const newPanX = viewportWidth / 2 - targetWorldX * transform.scale;
    const newPanY = viewportHeight / 2 - targetWorldY * transform.scale;
    onPanTo(newPanX, newPanY);
  };

  return (
    <div
      ref={containerRef}
      onClick={handleMinimapClick}
      className="absolute bottom-5 right-5 z-30 w-[180px] h-[120px] bg-[#0f172a]/90 light:bg-white/90 rounded-2xl border border-white/10 light:border-slate-300 shadow-2xl backdrop-blur-md overflow-hidden cursor-crosshair select-none"
    >
      <div className="relative w-full h-full">
        {/* Miniature nodes */}
        {layoutNodes.map((n) => {
          const nodeData = nodes[n.id];
          const color = WHIMSICAL_COLORS[nodeData?.colorId || "purple"];
          const nx = (n.x - minX) * miniScale;
          const ny = (n.y - minY) * miniScale;
          const nw = Math.max(3, n.width * miniScale);
          const nh = Math.max(2, n.height * miniScale);

          return (
            <div
              key={n.id}
              className="absolute rounded-sm pointer-events-none"
              style={{
                left: `${nx}px`,
                top: `${ny}px`,
                width: `${nw}px`,
                height: `${nh}px`,
                backgroundColor: color?.accent || "#8B5CF6",
                opacity: 0.8,
              }}
            />
          );
        })}

        {/* Viewport indicator rectangle */}
        <div
          className="absolute border-2 border-indigo-400 bg-indigo-500/15 rounded pointer-events-none transition-all duration-75"
          style={{
            left: `${Math.max(0, vpRectX)}px`,
            top: `${Math.max(0, vpRectY)}px`,
            width: `${Math.min(minimapWidth, Math.max(16, vpRectW))}px`,
            height: `${Math.min(minimapHeight, Math.max(12, vpRectH))}px`,
          }}
        />
      </div>
    </div>
  );
};

