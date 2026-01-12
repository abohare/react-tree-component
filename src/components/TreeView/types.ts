export interface TreeNode {
  id: string;
  name: string;
  children?: TreeNode[];
  isExpanded?: boolean;
  isLoading?: boolean;
  level?: number;
}

export interface TreeViewProps {
  data: TreeNode[];
  onNodeAdd?: (parentId: string, nodeName: string) => Promise<void>;
  onNodeDelete?: (nodeId: string) => Promise<void>;
  onNodeEdit?: (nodeId: string, newName: string) => Promise<void>;
  onNodeDrag?: (sourceId: string, targetId: string) => Promise<void>;
}

export interface DragState {
  isDragging: boolean;
  draggedNodeId: string | null;
  dragOverNodeId: string | null;
}