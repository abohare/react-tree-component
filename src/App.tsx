// src/App.tsx
import React, { useState } from 'react';
import TreeView from './components/TreeView/TreeView';
import { TreeNode } from './components/TreeView/types';
import './App.css';

const initialData: TreeNode[] = [
  {
    id: '1',
    name: 'Documents',
    isExpanded: true,
    children: [
      {
        id: '1-1',
        name: 'Work',
        isExpanded: false,
        children: [
          {
            id: '1-1-1',
            name: 'Projects',
            children: [],
            isExpanded: false,
          },
          {
            id: '1-1-2',
            name: 'Reports',
            children: [],
            isExpanded: false,
          },
        ],
      },
      {
        id: '1-2',
        name: 'Personal',
        isExpanded: true,
        children: [
          {
            id: '1-2-1',
            name: 'Photos',
            children: [],
            isExpanded: false,
          },
          {
            id: '1-2-2',
            name: 'Videos',
            children: [],
            isExpanded: false,
          },
        ],
      },
    ],
  },
  {
    id: '2',
    name: 'Applications',
    isExpanded: false,
    children: [],
  },
];

function App() {
  const [data] = useState<TreeNode[]>(initialData);

  // Mock function for adding node
  const handleAddNode = async (parentId: string, nodeName: string) => {
    console.log('Adding node:', { parentId, nodeName });
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 100));
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Tree View Component</h1>
        <p>Click + button to add child nodes. Double-click to edit.</p>
      </header>
      
      <div className="App-content">
        <TreeView 
          data={data} 
          onNodeAdd={handleAddNode}
        />
      </div>
    </div>
  );
}

export default App;