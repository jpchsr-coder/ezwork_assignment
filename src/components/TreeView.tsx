import React, { useState, useCallback } from 'react';
import TreeNode from './TreeNode';
import type { TreeNodeData } from '../types/tree';

interface TreeViewProps {
  data?: TreeNodeData[];
  onNodeClick?: (node: TreeNodeData) => void;
}

const TreeView: React.FC<TreeViewProps> = ({ data }) => {
  const [treeData, setTreeData] = useState<TreeNodeData[]>(data || generateMockData());

  const findNode = useCallback((nodes: TreeNodeData[], nodeId: string): TreeNodeData | null => {
    for (const node of nodes) {
      if (node.id === nodeId) return node;
      if (node.children) {
        const found = findNode(node.children, nodeId);
        if (found) return found;
      }
    }
    return null;
  }, []);

  const findParent = useCallback((nodes: TreeNodeData[], nodeId: string): TreeNodeData | null => {
    for (const node of nodes) {
      if (node.children?.some(child => child.id === nodeId)) return node;
      if (node.children) {
        const found = findParent(node.children, nodeId);
        if (found) return found;
      }
    }
    return null;
  }, []);

  const updateNode = useCallback((nodes: TreeNodeData[], nodeId: string, updater: (node: TreeNodeData) => TreeNodeData): TreeNodeData[] => {
    return nodes.map(node => {
      if (node.id === nodeId) {
        return updater(node);
      }
      if (node.children) {
        return {
          ...node,
          children: updateNode(node.children, nodeId, updater)
        };
      }
      return node;
    });
  }, []);

  const removeNode = useCallback((nodes: TreeNodeData[], nodeId: string): TreeNodeData[] => {
    return nodes.filter(node => node.id !== nodeId).map(node => {
      if (node.children) {
        return {
          ...node,
          children: removeNode(node.children, nodeId)
        };
      }
      return node;
    });
  }, []);

  const handleToggle = useCallback((nodeId: string) => {
    setTreeData(prev => updateNode(prev, nodeId, node => ({
      ...node,
      isExpanded: !node.isExpanded
    })));
  }, [updateNode]);

  const handleAdd = useCallback((parentId: string) => {
    const newLabel = window.prompt('Enter node name:');
    if (newLabel && newLabel.trim()) {
      const newNode: TreeNodeData = {
        id: `node-${Date.now()}`,
        label: newLabel.trim(),
        children: [],
        hasChildren: false,
        isExpanded: false
      };

      setTreeData(prev => updateNode(prev, parentId, node => ({
        ...node,
        children: [...(node.children || []), newNode],
        hasChildren: true,
        isExpanded: true
      })));
    }
  }, [updateNode]);

  const handleRemove = useCallback((nodeId: string) => {
    setTreeData(prev => removeNode(prev, nodeId));
  }, [removeNode]);

  const handleEdit = useCallback((nodeId: string, newLabel: string) => {
    setTreeData(prev => updateNode(prev, nodeId, node => ({
      ...node,
      label: newLabel
    })));
  }, [updateNode]);

  const handleDrop = useCallback((draggedId: string, targetId: string) => {
    const draggedNode = findNode(treeData, draggedId);
    if (!draggedNode) return;

    const newTreeData = removeNode(treeData, draggedId);
    const updatedTree = updateNode(newTreeData, targetId, node => ({
      ...node,
      children: [...(node.children || []), draggedNode],
      hasChildren: true,
      isExpanded: true
    }));

    setTreeData(updatedTree);
  }, [treeData, findNode, removeNode, updateNode]);

  const handleLoadChildren = useCallback(async (nodeId: string) => {
    setTreeData(prev => updateNode(prev, nodeId, node => ({
      ...node,
      isLoading: true
    })));

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    const mockChildren: TreeNodeData[] = [
      {
        id: `node-${Date.now()}-1`,
        label: `Child ${Math.floor(Math.random() * 100)}`,
        children: [],
        hasChildren: Math.random() > 0.5,
        isExpanded: false
      },
      {
        id: `node-${Date.now()}-2`,
        label: `Child ${Math.floor(Math.random() * 100)}`,
        children: [],
        hasChildren: Math.random() > 0.5,
        isExpanded: false
      }
    ];

    setTreeData(prev => updateNode(prev, nodeId, node => ({
      ...node,
      children: mockChildren,
      isLoading: false,
      hasChildren: true
    })));
  }, [updateNode]);

  return (
    <div className="tree-view">
      {treeData.map(node => (
        <TreeNode
          key={node.id}
          node={node}
          level={0}
          onToggle={handleToggle}
          onAdd={handleAdd}
          onRemove={handleRemove}
          onEdit={handleEdit}
          onDrop={handleDrop}
          onLoadChildren={handleLoadChildren}
        />
      ))}
    </div>
  );
};

function generateMockData(): TreeNodeData[] {
  return [
    {
      id: 'node-1',
      label: 'Level A',
      children: [
        {
          id: 'node-2',
          label: 'Level A',
          children: [
            {
              id: 'node-3',
              label: 'Level A',
              children: [
                {
                  id: 'node-4',
                  label: 'Level A',
                  children: [],
                  hasChildren: false,
                  isExpanded: false
                }
              ],
              hasChildren: true,
              isExpanded: true
            },
            {
              id: 'node-5',
              label: 'Level A',
              children: [],
              hasChildren: false,
              isExpanded: false
            },
            {
              id: 'node-6',
              label: 'Level A',
              children: [],
              hasChildren: false,
              isExpanded: false
            }
          ],
          hasChildren: true,
          isExpanded: true
        }
      ],
      hasChildren: true,
      isExpanded: true
    }
  ];
}

export default TreeView;
