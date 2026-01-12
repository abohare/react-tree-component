// src/components/TreeView/TreeView.tsx
import React, { useState } from 'react';
import TreeNodeComponent from './TreeNode';
import { TreeNode, TreeViewProps } from './types';
import './TreeView.css';

const TreeView: React.FC<TreeViewProps> = ({ data, onNodeAdd }) => {
  const [treeData, setTreeData] = useState<TreeNode[]>(data);

  // Helper function to find and update a node in the tree
  const updateNodeInTree = (
    nodes: TreeNode[],
    nodeId: string,
    updateFn: (node: TreeNode) => TreeNode
  ): TreeNode[] => {
    return nodes.map(node => {
      if (node.id === nodeId) {
        return updateFn(node);
      }
      if (node.children) {
        return {
          ...node,
          children: updateNodeInTree(node.children, nodeId, updateFn),
        };
      }
      return node;
    });
  };

  // Toggle node expansion
  const handleToggle = (nodeId: string) => {
    setTreeData(prev =>
      updateNodeInTree(prev, nodeId, (node) => ({
        ...node,
        isExpanded: !node.isExpanded,
      }))
    );
  };

  // Add a new node
  const handleAddNode = async (parentId: string, nodeName: string) => {
    // Call the prop callback if provided
    if (onNodeAdd) {
      await onNodeAdd(parentId, nodeName);
    }

    // Create new node
    const newNode: TreeNode = {
      id: `node-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: nodeName,
      children: [],
      isExpanded: false,
    };

    // Update the tree data
    setTreeData(prev =>
      updateNodeInTree(prev, parentId, (node) => {
        // If node doesn't have children array, create one
        const currentChildren = node.children || [];
        
        return {
          ...node,
          children: [...currentChildren, newNode],
          isExpanded: true, // Auto-expand parent when adding child
        };
      })
    );
  };

  // Delete node
  const handleDeleteNode = (nodeId: string) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this node and all its children?');
    if (!confirmDelete) return;

    const deleteNode = (nodes: TreeNode[]): TreeNode[] => {
      return nodes.filter(node => {
        if (node.id === nodeId) return false;
        if (node.children) {
          node.children = deleteNode(node.children);
        }
        return true;
      });
    };

    setTreeData(prev => deleteNode(prev));
  };

  // Edit node
  const handleEditNode = (nodeId: string, newName: string) => {
    setTreeData(prev =>
      updateNodeInTree(prev, nodeId, (node) => ({
        ...node,
        name: newName,
      }))
    );
  };

  return (
    <div className="tree-view">
      {treeData.map((node, index) => (
        <TreeNodeComponent
          key={`${node.id}-${index}`}
          node={node}
          index={index}
          level={0}
          onToggle={handleToggle}
          onAddNode={handleAddNode}
          onDeleteNode={handleDeleteNode}
          onEditNode={handleEditNode}
        />
      ))}
    </div>
  );
};

export default TreeView;