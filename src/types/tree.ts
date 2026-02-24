export interface TreeNodeData {
  id: string;
  label: string;
  children?: TreeNodeData[];
  isExpanded?: boolean;
  isLoading?: boolean;
  hasChildren?: boolean;
}

export interface TreeNodeProps {
  node: TreeNodeData;
  level: number;
  onToggle: (nodeId: string) => void;
  onAdd: (parentId: string) => void;
  onRemove: (nodeId: string) => void;
  onEdit: (nodeId: string, newLabel: string) => void;
  onDrop: (draggedId: string, targetId: string) => void;
  onLoadChildren: (nodeId: string) => Promise<void>;
}
