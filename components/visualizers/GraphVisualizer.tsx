
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../GameContext';
import { DSMode } from '../../types';

interface Node { id: number; x: number; y: number; }
interface Edge { source: number; target: number; }

export const GraphVisualizer: React.FC = () => {
    const { recordAction } = useGame();
    const [nodes, setNodes] = useState<Node[]>([
        {id: 0, x: 100, y: 100}, {id: 1, x: 300, y: 100},
        {id: 2, x: 100, y: 300}, {id: 3, x: 300, y: 300}, {id: 4, x: 200, y: 200}
    ]);
    const [edges, setEdges] = useState<Edge[]>([
        {source:0, target:1}, {source:0, target:2}, {source:1, target:3}, {source:2, target:3}, {source:4, target:0}, {source:4, target:3}
    ]);
    const [highlightNode, setHighlightNode] = useState<number | null>(null);
    const [foundNode, setFoundNode] = useState<number | null>(null);
    const [visitedNodes, setVisitedNodes] = useState<Set<number>>(new Set());
    const [logs, setLogs] = useState<string[]>([]);
    const [isAnimating, setIsAnimating] = useState(false);

    // Inputs
    const [nodeIdInput, setNodeIdInput] = useState('');
    const [sourceInput, setSourceInput] = useState('');
    const [targetInput, setTargetInput] = useState('');

    const addLog = (l: string) => setLogs(p => [...p, l]);

    // --- Operations ---

    const addNode = () => {
        if (!nodeIdInput) return;
        const id = parseInt(nodeIdInput);
        if(isNaN(id)) return;
        if(nodes.find(n => n.id === id)) {
            addLog(`Node ${id} already exists.`);
            return;
        }
        // Random position within bounds
        const x = Math.floor(Math.random() * 400) + 50;
        const y = Math.floor(Math.random() * 300) + 50;
        setNodes([...nodes, {id, x, y}]);
        addLog(`Added Node ${id} at (${x},${y})`);
        setNodeIdInput('');
    };

    const deleteNode = () => {
        if (!nodeIdInput) return;
        const id = parseInt(nodeIdInput);
        if(isNaN(id)) return;
        
        setNodes(nodes.filter(n => n.id !== id));
        setEdges(edges.filter(e => e.source !== id && e.target !== id));
        addLog(`Deleted Node ${id} and associated edges.`);
        setNodeIdInput('');
    };

    const addEdge = () => {
        const s = parseInt(sourceInput);
        const t = parseInt(targetInput);
        if(isNaN(s) || isNaN(t)) return;
        
        if(!nodes.find(n => n.id === s) || !nodes.find(n => n.id === t)) {
            addLog("Both nodes must exist.");
            return;
        }
        if(edges.find(e => (e.source === s && e.target === t) || (e.source === t && e.target === s))) {
            addLog("Edge already exists.");
            return;
        }

        setEdges([...edges, {source: s, target: t}]);
        addLog(`Added Edge ${s} - ${t}`);
        recordAction('INSERT', DSMode.GRAPH); // Treat Edge addition as 'INSERT' for challenge
        setSourceInput('');
        setTargetInput('');
    };

     const deleteEdge = () => {
        const s = parseInt(sourceInput);
        const t = parseInt(targetInput);
        if(isNaN(s) || isNaN(t)) return;

        setEdges(edges.filter(e => !((e.source === s && e.target === t) || (e.source === t && e.target === s))));
        addLog(`Deleted Edge ${s} - ${t}`);
        setSourceInput('');
        setTargetInput('');
    };

    const searchNode = async () => {
         if(isAnimating || !nodeIdInput) return;
         const id = parseInt(nodeIdInput);
         setIsAnimating(true);
         setLogs([]);
         setFoundNode(null);
         addLog(`Searching for Node ${id}...`);

         // Simple visual search (simulating a linear scan or lookup)
         for(let n of nodes) {
             setHighlightNode(n.id);
             await new Promise(r => setTimeout(r, 300));
             if(n.id === id) {
                 addLog(`Found Node ${id}!`);
                 setFoundNode(id);
                 setIsAnimating(false);
                 return;
             }
         }
         addLog(`Node ${id} not found.`);
         setHighlightNode(null);
         setIsAnimating(false);
    };

    // --- Traversals ---

    const bfs = async () => {
        if(isAnimating || nodes.length === 0) return;
        setIsAnimating(true);
        setLogs([]);
        setVisitedNodes(new Set());
        setFoundNode(null);
        
        const startId = nodes[0].id; // Start from first node in list
        addLog(`Starting BFS from Node ${startId}`);

        let queue = [startId];
        let visited = new Set<number>();
        visited.add(startId);
        setVisitedNodes(new Set(visited));
        
        while(queue.length > 0) {
            let curr = queue.shift()!;
            setHighlightNode(curr);
            addLog(`Visiting Node ${curr}`);
            await new Promise(r => setTimeout(r, 800));

            const neighbors = edges
                .filter(e => e.source === curr || e.target === curr)
                .map(e => e.source === curr ? e.target : e.source);
            
            for(let n of neighbors) {
                if(!visited.has(n)) {
                    visited.add(n);
                    setVisitedNodes(new Set(visited));
                    queue.push(n);
                    addLog(`Queueing neighbor ${n}`);
                    await new Promise(r => setTimeout(r, 400));
                }
            }
        }
        addLog("BFS Complete");
        setHighlightNode(null);
        setIsAnimating(false);
    };

    const dfs = async () => {
        if(isAnimating || nodes.length === 0) return;
        setIsAnimating(true);
        setLogs([]);
        setVisitedNodes(new Set());
        setFoundNode(null);
        
        const startId = nodes[0].id;
        addLog(`Starting DFS from Node ${startId}`);
        
        let visited = new Set<number>();
        await dfsRecursive(startId, visited);
        
        addLog("DFS Complete");
        setHighlightNode(null);
        setIsAnimating(false);
    };

    const dfsRecursive = async (curr: number, visited: Set<number>) => {
        visited.add(curr);
        setVisitedNodes(new Set(visited));
        setHighlightNode(curr);
        addLog(`Visiting Node ${curr}`);
        await new Promise(r => setTimeout(r, 800));

        const neighbors = edges
                .filter(e => e.source === curr || e.target === curr)
                .map(e => e.source === curr ? e.target : e.source);

        for(let n of neighbors) {
            if(!visited.has(n)) {
                addLog(`Going deeper to ${n}`);
                await dfsRecursive(n, visited);
            }
        }
    };

    return (
        <div className="flex flex-col h-full">
            {/* Controls */}
            <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm mb-4 border border-slate-200 dark:border-slate-700">
                <div className="flex flex-wrap gap-4 mb-4">
                     <div className="flex gap-2 items-center">
                        <input value={nodeIdInput} onChange={e => setNodeIdInput(e.target.value)} placeholder="Node ID" className="input-field w-24" />
                        <button onClick={addNode} disabled={isAnimating} className="btn-sm btn-primary">Add Node</button>
                        <button onClick={deleteNode} disabled={isAnimating} className="btn-sm btn-outline text-red-500 border-red-200 hover:bg-red-50">Del Node</button>
                        <button onClick={searchNode} disabled={isAnimating} className="btn-sm btn-secondary">Search</button>
                     </div>
                     <div className="w-px bg-slate-200 dark:bg-slate-600"></div>
                     <div className="flex gap-2 items-center">
                        <input value={sourceInput} onChange={e => setSourceInput(e.target.value)} placeholder="Src" className="input-field w-16" />
                        <input value={targetInput} onChange={e => setTargetInput(e.target.value)} placeholder="Tgt" className="input-field w-16" />
                        <button onClick={addEdge} disabled={isAnimating} className="btn-sm btn-primary">Add Edge</button>
                        <button onClick={deleteEdge} disabled={isAnimating} className="btn-sm btn-outline text-red-500 border-red-200 hover:bg-red-50">Del Edge</button>
                     </div>
                </div>
                <div className="flex gap-2">
                    <button onClick={bfs} disabled={isAnimating} className="btn-outline w-full">BFS Traversal</button>
                    <button onClick={dfs} disabled={isAnimating} className="btn-outline w-full">DFS Traversal</button>
                    <button onClick={() => { setVisitedNodes(new Set()); setLogs([]); setFoundNode(null); setHighlightNode(null); }} disabled={isAnimating} className="btn-outline w-full">Reset</button>
                </div>
            </div>

            {/* Canvas */}
            <div className="flex-1 flex flex-col md:flex-row gap-4">
                <div className="flex-[2] bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden relative">
                    <svg className="w-full h-full">
                        {edges.map((e, i) => {
                            const start = nodes.find(n => n.id === e.source);
                            const end = nodes.find(n => n.id === e.target);
                            if(!start || !end) return null;
                            return <line key={i} x1={start.x} y1={start.y} x2={end.x} y2={end.y} stroke="#cbd5e1" strokeWidth="2" />;
                        })}
                        {nodes.map((n) => (
                            <g key={n.id}>
                                <circle 
                                    cx={n.x} cy={n.y} r="25" 
                                    fill={foundNode === n.id ? '#10b981' : highlightNode === n.id ? '#f59e0b' : visitedNodes.has(n.id) ? '#6366f1' : '#3b82f6'} 
                                    className="transition-colors duration-500"
                                />
                                <text x={n.x} y={n.y} dy=".3em" textAnchor="middle" fill="white" fontWeight="bold">{n.id}</text>
                            </g>
                        ))}
                    </svg>
                    <div className="absolute top-2 right-2 text-xs text-slate-400">
                        * Nodes placed randomly on Add
                    </div>
                </div>
                <div className="flex-1 bg-slate-900 rounded-xl p-4 overflow-y-auto max-h-[400px]">
                     <h3 className="text-slate-400 text-xs font-bold uppercase mb-2">Logs</h3>
                     {logs.map((l, i) => <div key={i} className="text-slate-300 text-sm mb-1">{'>'} {l}</div>)}
                </div>
            </div>
        </div>
    );
};
