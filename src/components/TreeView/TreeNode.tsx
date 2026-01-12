// src/components/TreeView/TreeNode.tsx
import React, { useState, useRef, useEffect } from 'react';
import { TreeNode as TreeNodeType } from './types';
import './TreeView.css';

interface TreeNodeProps {
  node: TreeNodeType;
  index: number;
  level: number;
  onToggle: (nodeId: string) => void;
  onAddNode: (parentId: string, nodeName: string) => Promise<void>;
  onDeleteNode: (nodeId: string) => void;
  onEditNode: (nodeId: string, newName: string) => void;
}

const TreeNodeComponent: React.FC<TreeNodeProps> = ({
  node,
  level,
  onToggle,
  onAddNode,
  onDeleteNode,
  onEditNode,
}) => {
  const [isAdding, setIsAdding] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [newNodeName, setNewNodeName] = useState('');
  const [editValue, setEditValue] = useState(node.name);
  const [isLoading, setIsLoading] = useState(false);
  
  const addInputRef = useRef<HTMLInputElement>(null);
  const editInputRef = useRef<HTMLInputElement>(null);

  // Focus the input when adding or editing
  useEffect(() => {
    if (isAdding && addInputRef.current) {
      addInputRef.current.focus();
    }
  }, [isAdding]);

  useEffect(() => {
    if (isEditing && editInputRef.current) {
      editInputRef.current.focus();
      editInputRef.current.select();
    }
  }, [isEditing]);

  // Handle add button click
  const handleAddClick = () => {
    setIsAdding(true);
    setNewNodeName('');
  };

  // Handle add form submission
  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const trimmedName = newNodeName.trim();
    if (!trimmedName) {
      setIsAdding(false);
      return;
    }

    try {
      await onAddNode(node.id, trimmedName);
      setIsAdding(false);
      setNewNodeName('');
    } catch (error) {
      console.error('Failed to add node:', error);
    }
  };

  // Handle cancel add
  const handleCancelAdd = () => {
    setIsAdding(false);
    setNewNodeName('');
  };

  // Handle edit submission
  const handleEditSubmit = () => {
    const trimmedValue = editValue.trim();
    if (trimmedValue && trimmedValue !== node.name) {
      onEditNode(node.id, trimmedValue);
    }
    setIsEditing(false);
  };

  // Handle double click to edit
  const handleDoubleClick = () => {
    setIsEditing(true);
    setEditValue(node.name);
  };

  // Handle key events for edit
  const handleEditKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleEditSubmit();
    } else if (e.key === 'Escape') {
      setIsEditing(false);
      setEditValue(node.name);
    }
  };

  // Handle lazy loading simulation
  const handleToggleWithLoading = async () => {
    if (!node.children && !node.isExpanded) {
      setIsLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      setIsLoading(false);
    }
    onToggle(node.id);
  };

  const hasChildren = node.children && node.children.length > 0;
  const showChildren = node.isExpanded && hasChildren;

  return (
    <div className="tree-node">
      <div
        className="node-content"
        style={{ paddingLeft: `${level * 24 + 8}px` }}
      >
        <div className="node-header">
          {/* Toggle button */}
          {(hasChildren || node.children === undefined) && (
            <button
              className="toggle-btn"
              onClick={handleToggleWithLoading}
              disabled={isLoading}
              title={node.isExpanded ? 'Collapse' : 'Expand'}
            >
              {isLoading ? (
                <span className="spinner">⟳</span>
              ) : node.isExpanded ? (
                '▼'
              ) : (
                '▶'
              )}
            </button>
          )}
          
          {/* Placeholder for leaf nodes */}
          {!hasChildren && node.children !== undefined && (
            <span className="toggle-placeholder" />
          )}

          {/* Node name - editable on double click */}
          <div className="node-name" onDoubleClick={handleDoubleClick}>
            {isEditing ? (
              <input
                ref={editInputRef}
                type="text"
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onBlur={handleEditSubmit}
                onKeyDown={handleEditKeyDown}
                className="edit-input"
              />
            ) : (
              <span className="node-text">{node.name}</span>
            )}
          </div>

          {/* Action buttons */}
          <div className="node-actions">
            <button
              className="action-btn add-btn"
              onClick={handleAddClick}
              title="Add child node"
            >
              ＋
            </button>
            <button
              className="action-btn delete-btn"
              onClick={() => onDeleteNode(node.id)}
              title="Delete node"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Add node form */}
        {isAdding && (
          <form onSubmit={handleAddSubmit} className="add-form">
            <input
              ref={addInputRef}
              type="text"
              value={newNodeName}
              onChange={(e) => setNewNodeName(e.target.value)}
              placeholder="Enter node name"
              className="add-input"
            />
            <button type="submit" className="submit-btn">
              Add
            </button>
            <button 
              type="button" 
              onClick={handleCancelAdd}
              className="cancel-btn"
            >
              Cancel
            </button>
          </form>
        )}
      </div>

      {/* Render children if expanded */}
      {showChildren && (
        <div className="node-children">
          {node.children!.map((child, index) => (
            <TreeNodeComponent
              key={child.id}
              node={child}
              index={index}
              level={level + 1}
              onToggle={onToggle}
              onAddNode={onAddNode}
              onDeleteNode={onDeleteNode}
              onEditNode={onEditNode}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TreeNodeComponent;