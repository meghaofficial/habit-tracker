export type NodeStyle = "card" | "pill" | "underline";

export interface WhimsicalColor {
  id: string;
  name: string;
  accent: string;
  bgLight: string;
  bgDark: string;
  borderLight: string;
  borderDark: string;
  textLight: string;
  textDark: string;
  line: string;
  glow: string;
}

export interface MindMapNodeData {
  id: string;
  text: string;
  colorId: string;
  style: NodeStyle;
  icon?: string;
  hasCheckbox?: boolean;
  completed?: boolean;
  notes?: string;
  collapsed?: boolean;
  children: string[];
  parentId: string | null;
}

export type MindMapData = Record<string, MindMapNodeData>;

export interface LayoutNode {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  subtreeHeight: number;
  depth: number;
}

export type LayoutMap = Record<string, LayoutNode>;

export interface ConnectorLine {
  id: string;
  fromId: string;
  toId: string;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  color: string;
  path: string;
  underlinePath?: string;
}

export interface CanvasTransform {
  x: number;
  y: number;
  scale: number;
}

export interface DragState {
  isDragging: boolean;
  draggedNodeId: string | null;
  dropTargetId: string | null;
  dropPosition: "inside" | "before" | "after" | null;
  ghostX: number;
  ghostY: number;
}

export interface HistoryEntry {
  nodes: MindMapData;
  rootId: string;
  selectedNodeId: string | null;
}

