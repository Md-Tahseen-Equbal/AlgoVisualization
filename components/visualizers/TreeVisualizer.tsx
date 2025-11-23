
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '../GameContext';
import { DSMode } from '../../types';

class TreeNode {
    value: number;
    left: TreeNode | null = null;
    right: TreeNode | null = null;
    constructor(val: number) { this.value = val; }
}

export const TreeVisualizer: React.FC = () => {
    const { recordAction } = useGame();
    const [root, setRoot] = useState<TreeNode | null>(null);
    const [inputValue, setInputValue] = useState('');
    const [highlightNode, setHighlightNode] = useState<number | null>(null);
    const [foundNode, setFoundNode] = useState<number | null>(null);
    const [logs, setLogs] = useState<string[]>([]);
    const [isAnimating, setIsAnimating] = useState(false);

    const addLog = (t: string) => setLogs(p => [...p, t]);

    const insertNode = async () => {
        if(isAnimating || !inputValue) return;
        const val = parseInt(inputValue);
        if(isNaN(val)) return;

        setIsAnimating(true);
        setLogs([]);
        setFoundNode(null);
        addLog(`Request: Insert ${val}`);

        if(!root) {
            setRoot(new TreeNode(val));
            addLog(`Tree was empty. ${val} becomes Root.`);
        } else {
            const newRoot = cloneTree(root);
            await insertHelper(newRoot, val);
            setRoot(newRoot);
        }
        recordAction('INSERT', DSMode.TREE);
        setInputValue('');
        setIsAnimating(false);
    };

    const insertHelper = async (node: TreeNode, val: number) => {
        setHighlightNode(node.value);
        await new Promise(r => setTimeout(r, 500));
        
        if(val < node.value) {
            addLog(`${val} < ${node.value} → Go Left`);
            if(!node.left) {
                node.left = new TreeNode(val);
                addLog(`Found empty spot. Inserted ${val} as Left child of ${node.value}`);
            } else {
                await insertHelper(node.left, val);
            }
        } else if (val > node.value) {
            addLog(`${val} > ${node.value} → Go Right`);
            if(!node.right) {
                node.right = new TreeNode(val);
                addLog(`Found empty spot. Inserted ${val} as Right child of ${node.value}`);
            } else {
                await insertHelper(node.right, val);
            }
        } else {
             addLog(`${val} already exists! No duplicates.`);
        }
        setHighlightNode(null);
    };

    const searchNode = async () => {
        if(isAnimating || !inputValue) return;
        const val = parseInt(inputValue);
        if(isNaN(val)) return;

        setIsAnimating(true);
        setLogs([]);
        setFoundNode(null);
        addLog(`Request: Search ${val}`);
        
        let curr = root;
        let found = false;
        
        while(curr) {
            setHighlightNode(curr.value);
            await new Promise(r => setTimeout(r, 600));

            if(val === curr.value) {
                addLog(`Found ${val}!`);
                setFoundNode(curr.value);
                found = true;
                break;
            } else if (val < curr.value) {
                 addLog(`${val} < ${curr.value} → Go Left`);
                 curr = curr.left;
            } else {
                 addLog(`${val} > ${curr.value} → Go Right`);
                 curr = curr.right;
            }
        }

        if(!found) {
             setHighlightNode(null);
             addLog(`${val} not found in Tree.`);
        }
        setInputValue('');
        setIsAnimating(false);
    };

    const deleteNode = async () => {
        if(isAnimating || !inputValue) return;
        const val = parseInt(inputValue);
        if(isNaN(val)) return;
        
        if(!root) {
            addLog("Tree is empty.");
            return;
        }

        setIsAnimating(true);
        setLogs([]);
        setFoundNode(null);
        addLog(`Request: Delete ${val}`);

        // We use a clone to do the operation then update state
        const newRoot = cloneTree(root);
        const resultRoot = await deleteHelper(newRoot, val);
        setRoot(resultRoot);
        
        setHighlightNode(null);
        setInputValue('');
        setIsAnimating(false);
    };

    const deleteHelper = async (node: TreeNode | null, val: number): Promise<TreeNode | null> => {
        if (!node) {
            addLog("Reached NULL. Value not found.");
            return null;
        }

        setHighlightNode(node.value);
        await new Promise(r => setTimeout(r, 500));

        if (val < node.value) {
            addLog(`${val} < ${node.value} → Go Left`);
            node.left = await deleteHelper(node.left, val);
        } else if (val > node.value) {
             addLog(`${val} > ${node.value} → Go Right`);
            node.right = await deleteHelper(node.right, val);
        } else {
            // Node Found
            setFoundNode(node.value);
            addLog(`Found ${val}. Deleting...`);
            await new Promise(r => setTimeout(r, 800));

            // Case 1: No child
            if (!node.left && !node.right) {
                addLog("Leaf node. Just remove.");
                return null;
            }
            // Case 2: One child
            if (!node.left) {
                addLog("Has only Right child. Replace with Right.");
                return node.right;
            }
            if (!node.right) {
                addLog("Has only Left child. Replace with Left.");
                return node.left;
            }
            // Case 3: Two children
            addLog("Two children. Finding Inorder Successor (Smallest in Right Subtree).");
            let temp = node.right;
            while (temp.left) {
                temp = temp.left;
            }
            addLog(`Successor is ${temp.value}. Replace ${node.value} with ${temp.value}.`);
            node.value = temp.value;
            setHighlightNode(node.value); // Show replacement visually
            await new Promise(r => setTimeout(r, 600));
            addLog(`Now delete successor ${temp.value} from Right Subtree.`);
            node.right = await deleteHelper(node.right, temp.value);
        }
        return node;
    };

    const traverse = async (type: 'IN' | 'PRE' | 'POST') => {
        if(isAnimating || !root) return;
        setIsAnimating(true);
        setLogs([]);
        setFoundNode(null);
        addLog(`Starting ${type}-ORDER Traversal`);
        
        if(type === 'IN') await inorder(root);
        if(type === 'PRE') await preorder(root);
        if(type === 'POST') await postorder(root);

        setHighlightNode(null);
        addLog("Done.");
        setIsAnimating(false);
    };

    const inorder = async (node: TreeNode) => {
        if(!node) return;
        await inorder(node.left);
        setHighlightNode(node.value);
        addLog(`Visit ${node.value}`);
        await new Promise(r => setTimeout(r, 600));
        await inorder(node.right);
    }
    const preorder = async (node: TreeNode) => {
        if(!node) return;
        setHighlightNode(node.value);
        addLog(`Visit ${node.value}`);
        await new Promise(r => setTimeout(r, 600));
        await preorder(node.left);
        await preorder(node.right);
    }
    const postorder = async (node: TreeNode) => {
        if(!node) return;
        await postorder(node.left);
        await postorder(node.right);
        setHighlightNode(node.value);
        addLog(`Visit ${node.value}`);
        await new Promise(r => setTimeout(r, 600));
    }

    const cloneTree = (node: TreeNode | null): TreeNode | null => {
        if(!node) return null;
        const newNode = new TreeNode(node.value);
        newNode.left = cloneTree(node.left);
        newNode.right = cloneTree(node.right);
        return newNode;
    };

    const renderTree = (node: TreeNode | null, x: number, y: number, level: number) => {
        if(!node) return null;
        const gap = 150 / level;
        return (
            <g key={`${node.value}-${x}-${y}`}>
                {node.left && (
                    <line x1={x} y1={y} x2={x - gap} y2={y + 60} stroke="#64748b" strokeWidth="2" />
                )}
                {node.right && (
                    <line x1={x} y1={y} x2={x + gap} y2={y + 60} stroke="#64748b" strokeWidth="2" />
                )}
                <circle 
                    cx={x} cy={y} r="20" 
                    fill={foundNode === node.value ? '#10b981' : highlightNode === node.value ? '#f59e0b' : '#3b82f6'} 
                    className="transition-colors duration-300"
                />
                <text x={x} y={y} dy=".3em" textAnchor="middle" fill="white" fontWeight="bold" fontSize="12">
                    {node.value}
                </text>
                {renderTree(node.left, x - gap, y + 60, level + 1)}
                {renderTree(node.right, x + gap, y + 60, level + 1)}
            </g>
        );
    };

    return (
        <div className="flex flex-col h-full">
             <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm mb-4 flex flex-wrap gap-4 items-center border border-slate-200 dark:border-slate-700">
                <input 
                    type="number" 
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Val"
                    className="input-field w-20"
                />
                <button onClick={insertNode} disabled={isAnimating} className="btn-primary">Insert</button>
                <button onClick={searchNode} disabled={isAnimating} className="btn-secondary">Search</button>
                <button onClick={deleteNode} disabled={isAnimating} className="btn-outline border-red-400 text-red-500 hover:bg-red-50">Delete</button>
                <div className="w-px h-8 bg-slate-300 mx-1"></div>
                <button onClick={() => traverse('IN')} disabled={isAnimating} className="btn-sm btn-outline text-xs">Inorder</button>
                <button onClick={() => traverse('PRE')} disabled={isAnimating} className="btn-sm btn-outline text-xs">Preorder</button>
                <button onClick={() => traverse('POST')} disabled={isAnimating} className="btn-sm btn-outline text-xs">Postorder</button>
            </div>

            <div className="flex-1 flex flex-col md:flex-row gap-4">
                 <div className="flex-[2] bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden flex items-center justify-center">
                    <svg viewBox="0 0 600 400" className="w-full h-full">
                        {root && renderTree(root, 300, 40, 2)}
                        {!root && <text x="300" y="200" textAnchor="middle" fill="gray">Empty Tree</text>}
                    </svg>
                 </div>
                 <div className="flex-1 bg-slate-900 rounded-xl p-4 overflow-y-auto max-h-[400px]">
                    <h3 className="text-slate-400 text-xs font-bold uppercase mb-2">Operation Log</h3>
                    {logs.map((l, i) => <div key={i} className="text-slate-300 text-sm mb-1">{'>'} {l}</div>)}
                </div>
            </div>
        </div>
    );
};
