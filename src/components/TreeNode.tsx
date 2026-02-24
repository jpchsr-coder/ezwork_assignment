import React, { useState, useRef, useEffect } from 'react';
import type { TreeNodeProps } from '../types/tree';

const TreeNode: React.FC<TreeNodeProps> = ({
  node,
  level,
  onToggle,
  onAdd,
  onRemove,
  onEdit,
  onDrop,
  onLoadChildren,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(node.label);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const editInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && editInputRef.current) {
      editInputRef.current.focus();
      editInputRef.current.select();
    }
  }, [isEditing]);

  const handleToggle = () => {
    if (node.hasChildren && !node.children?.length && !node.isLoading) {
      onLoadChildren(node.id);
    }
    onToggle(node.id);
  };

  const handleAdd = () => {
    onAdd(node.id);
  };

  const handleRemove = () => {
    if (window.confirm(`Are you sure you want to delete "${node.label}" and all its children?`)) {
      onRemove(node.id);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditValue(node.label);
  };

  const handleEditSubmit = () => {
    if (editValue.trim() && editValue !== node.label) {
      onEdit(node.id, editValue.trim());
    }
    setIsEditing(false);
  };

  const handleEditCancel = () => {
    setIsEditing(false);
    setEditValue(node.label);
  };

  const handleDragStart = (e: React.DragEvent) => {
    setIsDragging(true);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', node.id);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const draggedId = e.dataTransfer.getData('text/plain');
    if (draggedId !== node.id) {
      onDrop(draggedId, node.id);
    }
  };

  const hasChildren = node.hasChildren || (node.children && node.children.length > 0);
  const isExpanded = node.isExpanded && hasChildren;

  return (
    <div className={`tree-node ${isDragging ? 'dragging' : ''} ${dragOver ? 'drag-over' : ''}`}>
      <div
        className="tree-node-content"
        style={{ paddingLeft: `${level * 20}px` }}
        draggable
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <button
          className="tree-expand-btn"
          onClick={handleToggle}
          disabled={!hasChildren}
        >
          {node.isLoading ? (
            <span className="loading-spinner">⏳</span>
          ) : hasChildren ? (
            <span className="expand-icon">{isExpanded ? '▼' : '▶'}</span>
          ) : (
            <span className="no-children">•</span>
          )}
        </button>

        <div className="tree-node-icon">
          <span className="node-circle">{node.label.charAt(0).toUpperCase()}</span>
        </div>

        {isEditing ? (
          <input
            ref={editInputRef}
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={handleEditSubmit}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleEditSubmit();
              if (e.key === 'Escape') handleEditCancel();
            }}
            className="tree-node-input"
          />
        ) : (
          <span className="tree-node-label" onDoubleClick={handleEdit}>
            {node.label}
          </span>
        )}

        <div className="tree-node-actions">
          <button className="tree-action-btn add-btn" onClick={handleAdd} title="Add child">
            +
          </button>
          <button className="tree-action-btn edit-btn" onClick={handleEdit} title="Edit">
            ✏️
          </button>
          <button className="tree-action-btn remove-btn" onClick={handleRemove} title="Delete">
            🗑️
          </button>
        </div>
      </div>

      {isExpanded && node.children && (
        <div className="tree-children">
          {node.children.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              level={level + 1}
              onToggle={onToggle}
              onAdd={onAdd}
              onRemove={onRemove}
              onEdit={onEdit}
              onDrop={onDrop}
              onLoadChildren={onLoadChildren}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TreeNode;
