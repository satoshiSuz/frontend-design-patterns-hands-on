'use client';

import { useState } from 'react';
import { FileNode } from './data';

export function TreeNode({ node, depth = 0 }: { node: FileNode; depth?: number }) {
  const [isOpen, setIsOpen] = useState(false);
  const isFolder = node.type === 'folder';

  const handleToggle = () => {
    if (isFolder) {
      setIsOpen(!isOpen);
    }
  };

  return (
    <div className="select-none">
      <div
        className={`flex items-center gap-2 py-1.5 px-2 rounded-md ${
          isFolder ? 'cursor-pointer hover:bg-gray-100/80 active:bg-gray-200 text-gray-800' : 'text-gray-600'
        }`}
        onClick={handleToggle}
        style={{ paddingLeft: `${depth * 1 + 0.5}rem` }}
      >
        {/* アイコン部分 */}
        <span className="w-5 flex justify-center text-lg">
          {isFolder ? (isOpen ? '📂' : '📁') : '📄'}
        </span>
        
        {/* ファイル名 */}
        <span className="text-sm font-medium tracking-wide">
          {node.name}
        </span>
      </div>

      {/* 自身（TreeNode）を再帰的に呼び出す部分 */}
      {isFolder && isOpen && node.children && (
        <div className="flex flex-col">
          {node.children.map((child, index) => (
            <TreeNode key={`${child.name}-${index}`} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}
