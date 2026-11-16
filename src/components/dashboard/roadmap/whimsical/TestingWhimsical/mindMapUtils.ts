import { LAYOUT_CONFIG, WHIMSICAL_COLORS } from "./constants";
import type {
  CanvasTransform,
  ConnectorLine,
  LayoutMap,
  MindMapData,
  MindMapNodeData,
} from "./types";

/**
 * Estimates node width and height based on text and styling.
 */
export function estimateNodeDimensions(
  node: MindMapNodeData,
  isRoot: boolean,
): { width: number; height: number } {
  const textLen = node.text ? node.text.length : 6;
  const charWidth = isRoot ? 10.5 : 8.8;

  let width = Math.round(textLen * charWidth) + 36;
  if (node.icon) width += 28;
  if (node.hasCheckbox) width += 26;
  if (node.notes) width += 20;

  const minW = isRoot
    ? LAYOUT_CONFIG.ROOT_MIN_WIDTH
    : LAYOUT_CONFIG.MIN_NODE_WIDTH;
  const maxW = LAYOUT_CONFIG.MAX_NODE_WIDTH;
  const finalWidth = Math.max(minW, Math.min(width, maxW));

  // Determine height
  const baseHeight = isRoot
    ? LAYOUT_CONFIG.ROOT_MIN_HEIGHT
    : LAYOUT_CONFIG.NODE_MIN_HEIGHT;
  // If text is wrapped (exceeds width capacity)
  const lineEstimate = Math.ceil(
    (textLen * charWidth) / (finalWidth - 40),
  );
  const extraLines = Math.max(0, lineEstimate - 1);
  const finalHeight = baseHeight + extraLines * 18;

  return { width: finalWidth, height: finalHeight };
}

/**
 * Computes exact collision-free hierarchical layout for the mind map tree.
 */
export function computeMindMapLayout(
  rootId: string,
  nodes: MindMapData,
): LayoutMap {
  const layout: LayoutMap = {};

  if (!nodes[rootId]) return layout;

  // Pass 1: compute dimensions and recursive subtree heights
  function computeSubtreeHeights(nodeId: string, depth: number): number {
    const node = nodes[nodeId];
    if (!node) return 0;

    const isRoot = nodeId === rootId;
    const { width, height } = estimateNodeDimensions(node, isRoot);

    layout[nodeId] = {
      id: nodeId,
      x: 0,
      y: 0,
      width,
      height,
      subtreeHeight: height,
      depth,
    };

    // If collapsed or no children
    if (node.collapsed || !node.children || node.children.length === 0) {
      layout[nodeId].subtreeHeight = height;
      return height;
    }

    let totalChildrenSubtreeHeight = 0;
    const validChildren = node.children.filter((cid) => Boolean(nodes[cid]));

    validChildren.forEach((childId, index) => {
      const childSubtreeHeight = computeSubtreeHeights(childId, depth + 1);
      totalChildrenSubtreeHeight += childSubtreeHeight;
      if (index < validChildren.length - 1) {
        totalChildrenSubtreeHeight += LAYOUT_CONFIG.V_GAP;
      }
    });

    const subtreeHeight = Math.max(height, totalChildrenSubtreeHeight);
    layout[nodeId].subtreeHeight = subtreeHeight;
    return subtreeHeight;
  }

  computeSubtreeHeights(rootId, 0);

  // Pass 2: assign absolute x and y positions
  const rootNode = layout[rootId];
  if (!rootNode) return layout;

  rootNode.x = 80;
  rootNode.y = 0;

  function placeChildren(parentId: string) {
    const parentNode = nodes[parentId];
    const parentLayout = layout[parentId];
    if (!parentNode || !parentLayout || parentNode.collapsed) return;

    const validChildren = parentNode.children.filter((cid) => Boolean(nodes[cid]));
    if (validChildren.length === 0) return;

    // Total vertical span of all direct children
    let totalChildrenHeight = 0;
    validChildren.forEach((cid, idx) => {
      totalChildrenHeight += layout[cid]?.subtreeHeight || 0;
      if (idx < validChildren.length - 1) {
        totalChildrenHeight += LAYOUT_CONFIG.V_GAP;
      }
    });

    const parentCenterY = parentLayout.y + parentLayout.height / 2;
    let currentY = parentCenterY - totalChildrenHeight / 2;

    validChildren.forEach((childId) => {
      const childLayout = layout[childId];
      if (!childLayout) return;

      const childSubtreeHeight = childLayout.subtreeHeight;
      const childCenterY = currentY + childSubtreeHeight / 2;

      childLayout.x = parentLayout.x + parentLayout.width + LAYOUT_CONFIG.H_GAP;
      childLayout.y = childCenterY - childLayout.height / 2;

      currentY += childSubtreeHeight + LAYOUT_CONFIG.V_GAP;

      // Recurse for grandchildren
      placeChildren(childId);
    });
  }

  placeChildren(rootId);

  return layout;
}

/**
 * Generates smooth SVG Cubic Bezier connectors between parent and children.
 */
export function generateConnectors(
  rootId: string,
  nodes: MindMapData,
  layout: LayoutMap,
): ConnectorLine[] {
  const connectors: ConnectorLine[] = [];

  function traverse(nodeId: string) {
    const node = nodes[nodeId];
    const parentLayout = layout[nodeId];
    if (!node || !parentLayout || node.collapsed) return;

    const validChildren = (node.children || []).filter((cid) => Boolean(nodes[cid]));

    validChildren.forEach((childId) => {
      const child = nodes[childId];
      const childLayout = layout[childId];
      if (!child || !childLayout) return;

      const startX = parentLayout.x + parentLayout.width;
      const startY = parentLayout.y + parentLayout.height / 2;

      let endX = childLayout.x;
      let endY = childLayout.y + childLayout.height / 2;

      if (child.style === "underline") {
        // Connect to baseline for underline style
        endY = childLayout.y + childLayout.height;
      }

      const dx = Math.max(20, endX - startX);
      const c1x = startX + dx * 0.45;
      const c1y = startY;
      const c2x = endX - dx * 0.45;
      const c2y = endY;

      const path = `M ${startX} ${startY} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${endX} ${endY}`;

      let underlinePath: string | undefined;
      if (child.style === "underline") {
        underlinePath = `M ${endX} ${endY} L ${endX + childLayout.width} ${endY}`;
      }

      const colorData = WHIMSICAL_COLORS[child.colorId] || WHIMSICAL_COLORS.purple;

      connectors.push({
        id: `conn_${nodeId}_${childId}`,
        fromId: nodeId,
        toId: childId,
        startX,
        startY,
        endX,
        endY,
        color: colorData.accent,
        path,
        underlinePath,
      });

      traverse(childId);
    });
  }

  traverse(rootId);
  return connectors;
}

/**
 * Recursively retrieves all descendant node IDs of a given node.
 */
export function getSubtreeNodeIds(nodeId: string, nodes: MindMapData): string[] {
  const result: string[] = [];
  function collect(id: string) {
    const node = nodes[id];
    if (!node) return;
    (node.children || []).forEach((cid) => {
      result.push(cid);
      collect(cid);
    });
  }
  collect(nodeId);
  return result;
}

/**
 * Automatically fits the entire mind map into the view viewport.
 */
export function calculateFitViewTransform(
  layout: LayoutMap,
  viewportWidth: number,
  viewportHeight: number,
  padding = 80,
): CanvasTransform {
  const nodes = Object.values(layout);
  if (nodes.length === 0) {
    return { x: viewportWidth / 3, y: viewportHeight / 2, scale: 1 };
  }

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  nodes.forEach((n) => {
    minX = Math.min(minX, n.x);
    minY = Math.min(minY, n.y);
    maxX = Math.max(maxX, n.x + n.width);
    maxY = Math.max(maxY, n.y + n.height);
  });

  const contentW = maxX - minX;
  const contentH = maxY - minY;

  const availableW = Math.max(200, viewportWidth - padding * 2);
  const availableH = Math.max(200, viewportHeight - padding * 2);

  const scaleX = availableW / contentW;
  const scaleY = availableH / contentH;
  const scale = Math.min(1.25, Math.max(0.35, Math.min(scaleX, scaleY)));

  const centerX = minX + contentW / 2;
  const centerY = minY + contentH / 2;

  const x = viewportWidth / 2 - centerX * scale;
  const y = viewportHeight / 2 - centerY * scale;

  return { x, y, scale };
}

/**
 * Export mind map to clean markdown outline.
 */
export function exportToMarkdown(rootId: string, nodes: MindMapData): string {
  const lines: string[] = [];

  function traverse(nodeId: string, indent: number) {
    const node = nodes[nodeId];
    if (!node) return;

    const spaces = "  ".repeat(indent);
    const prefix = node.hasCheckbox
      ? node.completed
        ? "- [x] "
        : "- [ ] "
      : "- ";
    const iconPart = node.icon ? `${node.icon} ` : "";
    lines.push(`${spaces}${prefix}${iconPart}${node.text}`);

    if (node.notes) {
      const noteIndent = "  ".repeat(indent + 1);
      lines.push(`${noteIndent}> ${node.notes.replace(/\n/g, `\n${noteIndent}> `)}`);
    }

    (node.children || []).forEach((childId) => {
      traverse(childId, indent + 1);
    });
  }

  traverse(rootId, 0);
  return lines.join("\n");
}
