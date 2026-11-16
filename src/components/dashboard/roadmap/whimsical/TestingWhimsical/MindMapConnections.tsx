import React from "react";
import type { ConnectorLine } from "./types";

interface MindMapConnectionsProps {
  connectors: ConnectorLine[];
  selectedNodeId: string | null;
}

export const MindMapConnections: React.FC<MindMapConnectionsProps> = ({
  connectors,
  selectedNodeId,
}) => {
  return (
    <svg
      className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-visible z-0"
      style={{ overflow: "visible" }}
    >
      <defs>
        <filter id="branch-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {connectors.map((conn) => {
        const isHighlighted =
          selectedNodeId === conn.toId || selectedNodeId === conn.fromId;

        return (
          <g key={conn.id} className="transition-opacity duration-200">
            {/* Background shadow path for contrast */}
            <path
              d={conn.path}
              fill="none"
              stroke="rgba(0,0,0,0.25)"
              strokeWidth={isHighlighted ? 4 : 3}
              strokeLinecap="round"
              transform="translate(0, 1)"
            />

            {/* Main bezier curve */}
            <path
              d={conn.path}
              fill="none"
              stroke={conn.color}
              strokeWidth={isHighlighted ? 2.8 : 2}
              strokeLinecap="round"
              strokeOpacity={isHighlighted ? 1 : 0.85}
              filter={isHighlighted ? "url(#branch-glow)" : undefined}
              className="transition-all duration-150"
            />

            {/* Underline extension if child has underline style */}
            {conn.underlinePath && (
              <path
                d={conn.underlinePath}
                fill="none"
                stroke={conn.color}
                strokeWidth={isHighlighted ? 2.5 : 2}
                strokeLinecap="round"
                strokeOpacity={isHighlighted ? 1 : 0.85}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
};

