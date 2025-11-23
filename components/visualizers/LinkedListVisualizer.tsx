
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, ArrowLeftRight, RefreshCw, CornerDownLeft, Search, Trash2, Plus } from 'lucide-react';
import { useGame } from '../GameContext';
import { DSMode } from '../../types';

type LLMode = 'SINGLY' | 'DOUBLY' | 'CIRCULAR' | 'DOUBLY_CIRCULAR';

interface Node {
    id: number;
    value: number;
}

export const LinkedListVisualizer: React.FC = () => {
    const { recordAction } = useGame();
    const [mode, setMode] = useState<LLMode>('SINGLY');
    const [nodes, setNodes] = useState<Node[]>([
        { id: 1, value: 10 },
        { id: 2, value: 20 },
        { id: 3, value: 30 }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [inputIndex, setInputIndex] = useState('');
    const [logs, setLogs] = useState<string[]>([]);
    const [isAnimating, setIsAnimating] = useState(false);
    const [highlightIndex, setHighlightIndex] = useState<number | null>(null);
    const [foundIndex, setFoundIndex] = useState<number | null>(null);

    const addLog = (text: string) => setLogs(prev => [...prev, text]);

    // --- Helpers ---
    const reset = () => {
        setNodes([]);
        setLogs([]);
        setHighlightIndex(null);
        setFoundIndex(null);
    };

    const switchMode = (newMode: LLMode) => {
        setMode(newMode);
        setLogs([]);
        setHighlightIndex(null);
        setFoundIndex(null);
    };

    // --- Operations ---

    const insert = async () => {
        if (isAnimating || !inputValue) return;
        const val = parseInt(inputValue);
        const idx = inputIndex === '' ? nodes.length : parseInt(inputIndex);
        
        if (isNaN(val)) return;
        if (idx < 0 || idx > nodes.length) {
            addLog(`Error: Index ${idx} out of bounds`);
            return;
        }

        setIsAnimating(true);
        setFoundIndex(null);
        setLogs([]);
        addLog(`Request: Insert ${val} at index ${idx}`);

        // 1. Create Node
        addLog(`Creating new Node(${val})...`);
        await new Promise(r => setTimeout(r, 500));
        
        // 2. Traverse if needed
        if (idx > 0) {
            addLog("Traversing to position...");
            for (let i = 0; i < idx; i++) {
                setHighlightIndex(i);
                await new Promise(r => setTimeout(r, 300));
            }
        }
        setHighlightIndex(null);

        // 3. Pointer Adjustments Log
        if (nodes.length === 0) {
            addLog("List empty. Node becomes Head.");
            if (mode.includes('CIRCULAR')) addLog("Head points to itself (Circular).");
        } else if (idx === 0) {
            addLog("Inserting at Head.");
            if (mode === 'DOUBLY' || mode === 'DOUBLY_CIRCULAR') addLog("Updating Prev pointers.");
            if (mode.includes('CIRCULAR')) addLog("Updating Tail next to new Head.");
        } else if (idx === nodes.length) {
            addLog("Inserting at Tail.");
            if (mode.includes('CIRCULAR')) addLog("New Tail points to Head.");
        } else {
            addLog("Inserting in middle. Adjusting Prev/Next pointers.");
        }

        const newNode = { id: Date.now(), value: val };
        const newNodes = [...nodes];
        newNodes.splice(idx, 0, newNode);
        setNodes(newNodes);
        
        await new Promise(r => setTimeout(r, 400));
        addLog(`Insertion complete.`);
        recordAction('INSERT', DSMode.LINKED_LIST);
        setInputValue('');
        setInputIndex('');
        setIsAnimating(false);
    };

    const deleteVal = async () => {
        if (isAnimating || !inputValue) return;
        const val = parseInt(inputValue);
        if (isNaN(val)) return;

        setIsAnimating(true);
        setFoundIndex(null);
        setLogs([]);
        addLog(`Request: Delete Node with value ${val}`);

        let idx = -1;
        // Search phase
        for (let i = 0; i < nodes.length; i++) {
            setHighlightIndex(i);
            addLog(`Checking index ${i}: ${nodes[i].value} == ${val}?`);
            await new Promise(r => setTimeout(r, 400));
            if (nodes[i].value === val) {
                idx = i;
                setFoundIndex(i);
                addLog("Match found!");
                break;
            }
        }

        if (idx === -1) {
            addLog("Value not found.");
            setHighlightIndex(null);
            setIsAnimating(false);
            return;
        }

        // Deletion Logic Logs
        await new Promise(r => setTimeout(r, 500));
        if (mode === 'SINGLY') {
            addLog("Unlinking node from list...");
        } else if (mode === 'DOUBLY') {
            addLog("Updating Prev and Next pointers of neighbors...");
        } else if (mode.includes('CIRCULAR')) {
             addLog("Updating Circular pointers...");
             if (idx === 0 || idx === nodes.length - 1) addLog("Head/Tail adjusted to maintain cycle.");
        }

        const newNodes = nodes.filter((_, i) => i !== idx);
        setNodes(newNodes);
        
        addLog("Node deleted.");
        recordAction('DELETE', DSMode.LINKED_LIST);
        setHighlightIndex(null);
        setFoundIndex(null);
        setInputValue('');
        setIsAnimating(false);
    };

    const search = async () => {
        if (isAnimating || !inputValue) return;
        const val = parseInt(inputValue);
        if (isNaN(val)) return;

        setIsAnimating(true);
        setFoundIndex(null);
        setLogs([]);
        addLog(`Request: Search ${val}`);

        let found = false;
        const limit = mode.includes('CIRCULAR') ? nodes.length + 1 : nodes.length; // Prevent infinite visual loop logic

        for (let i = 0; i < nodes.length; i++) {
            setHighlightIndex(i);
            addLog(`Visiting Index ${i}...`);
            await new Promise(r => setTimeout(r, 400));
            
            if (nodes[i].value === val) {
                setFoundIndex(i);
                addLog(`Found ${val} at Index ${i}!`);
                found = true;
                break;
            }
        }

        if (!found) {
             setHighlightIndex(null);
             addLog(`Value ${val} not found in list.`);
        }
        setIsAnimating(false);
    };

    const traverse = async (direction: 'FORWARD' | 'BACKWARD') => {
        if (isAnimating || nodes.length === 0) return;
        setIsAnimating(true);
        setFoundIndex(null);
        setLogs([]);
        addLog(`Starting ${direction} Traversal...`);

        if (direction === 'FORWARD') {
            for (let i = 0; i < nodes.length; i++) {
                setHighlightIndex(i);
                addLog(`Visiting Node ${nodes[i].value}`);
                await new Promise(r => setTimeout(r, 400));
            }
            if (mode.includes('CIRCULAR')) {
                addLog("Circular: Next of Tail is Head. (Loop logic)");
                await new Promise(r => setTimeout(r, 400));
                setHighlightIndex(0); // Show loop
                await new Promise(r => setTimeout(r, 400));
            } else {
                addLog("Reached NULL.");
            }
        } else {
            // Backward
            for (let i = nodes.length - 1; i >= 0; i--) {
                setHighlightIndex(i);
                addLog(`Visiting Node ${nodes[i].value}`);
                await new Promise(r => setTimeout(r, 400));
            }
            if (mode === 'DOUBLY_CIRCULAR') {
                 addLog("Circular: Prev of Head is Tail.");
                 await new Promise(r => setTimeout(r, 400));
                 setHighlightIndex(nodes.length - 1);
                 await new Promise(r => setTimeout(r, 400));
            } else {
                 addLog("Reached NULL.");
            }
        }
        
        setHighlightIndex(null);
        addLog("Traversal Complete.");
        setIsAnimating(false);
    };

    // --- Render Components ---

    const renderNode = (node: Node, index: number) => {
        const isHead = index === 0;
        const isTail = index === nodes.length - 1;
        const isActive = highlightIndex === index;
        const isFound = foundIndex === index;

        const showPrev = mode === 'DOUBLY' || mode === 'DOUBLY_CIRCULAR';
        
        return (
            <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ 
                    opacity: 1, 
                    scale: isActive || isFound ? 1.05 : 1,
                    y: isActive ? -5 : 0
                }}
                exit={{ opacity: 0, scale: 0 }}
                className="flex items-center"
                key={node.id}
            >
                {/* Node Box */}
                <div className={`
                    flex flex-col relative rounded-lg border-2 shadow-md transition-all duration-300
                    ${isFound ? 'border-green-500 bg-green-50 dark:bg-green-900/30' : 
                      isActive ? 'border-amber-500 bg-amber-50 dark:bg-amber-900/30' : 
                      'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800'}
                `}>
                    {/* Labels */}
                    {isHead && <span className="absolute -top-6 left-0 right-0 text-center text-[10px] font-bold text-blue-500">HEAD</span>}
                    {isTail && <span className="absolute -bottom-6 left-0 right-0 text-center text-[10px] font-bold text-purple-500">TAIL</span>}

                    <div className="flex divide-x divide-slate-300 dark:divide-slate-600">
                        {showPrev && (
                             <div className="px-2 py-3 bg-slate-100 dark:bg-slate-700/50 flex flex-col items-center justify-center min-w-[30px]">
                                <span className="text-[10px] text-slate-400">Prev</span>
                                <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-1"></div>
                            </div>
                        )}
                        <div className="px-4 py-3 flex items-center justify-center min-w-[50px] font-bold text-lg dark:text-white">
                            {node.value}
                        </div>
                        <div className="px-2 py-3 bg-slate-100 dark:bg-slate-700/50 flex flex-col items-center justify-center min-w-[30px]">
                            <span className="text-[10px] text-slate-400">Next</span>
                            <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-1"></div>
                        </div>
                    </div>
                    
                    <span className="absolute -bottom-4 right-1 text-[8px] text-slate-400">addr:{1000 + index*4}</span>
                </div>

                {/* Arrow / Connector */}
                <div className="mx-2 flex items-center justify-center text-slate-400">
                   {!isTail ? (
                        mode === 'SINGLY' || mode === 'CIRCULAR' ? <ArrowRight size={24} /> : <ArrowLeftRight size={24} />
                   ) : (
                        // End of list logic
                        mode === 'SINGLY' || mode === 'DOUBLY' ? (
                            <span className="font-mono text-sm ml-1 opacity-50">NULL</span>
                        ) : (
                            // Circular Indicators
                            <div className="flex flex-col items-center relative">
                                <div className="h-0.5 w-8 bg-slate-400 relative">
                                    <div className="absolute right-0 -top-1 w-2 h-2 border-t-2 border-r-2 border-slate-400 rotate-45"></div>
                                </div>
                                <span className="text-[10px] font-mono mt-1 text-blue-400">HEAD</span>
                            </div>
                        )
                   )}
                </div>
            </motion.div>
        );
    }

    return (
        <div className="flex flex-col h-full">
            {/* Controls */}
            <div className="space-y-4 mb-6">
                {/* Mode Selector */}
                <div className="flex flex-wrap gap-2 pb-4 border-b border-slate-200 dark:border-slate-700">
                    <button onClick={() => switchMode('SINGLY')} className={`btn-sm ${mode === 'SINGLY' ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>Singly</button>
                    <button onClick={() => switchMode('DOUBLY')} className={`btn-sm ${mode === 'DOUBLY' ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>Doubly</button>
                    <button onClick={() => switchMode('CIRCULAR')} className={`btn-sm ${mode === 'CIRCULAR' ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>Circular</button>
                    <button onClick={() => switchMode('DOUBLY_CIRCULAR')} className={`btn-sm ${mode === 'DOUBLY_CIRCULAR' ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>Doubly Circular</button>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3 bg-white dark:bg-slate-800 p-3 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
                    <div className="flex gap-2">
                        <input 
                            type="number" 
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Val"
                            className="input-field w-20"
                        />
                        <input 
                            type="number" 
                            value={inputIndex}
                            onChange={(e) => setInputIndex(e.target.value)}
                            placeholder="Idx (Opt)"
                            className="input-field w-20"
                        />
                    </div>
                    <div className="h-8 w-px bg-slate-300 dark:bg-slate-600 mx-1"></div>
                    <button onClick={insert} disabled={isAnimating} className="btn-primary" title="Insert Node">
                        <Plus size={16} /> Insert
                    </button>
                    <button onClick={deleteVal} disabled={isAnimating} className="btn-secondary bg-red-600 hover:bg-red-700" title="Delete Value">
                        <Trash2 size={16} /> Delete
                    </button>
                    <button onClick={search} disabled={isAnimating} className="btn-outline" title="Search Value">
                        <Search size={16} /> Search
                    </button>
                    <div className="h-8 w-px bg-slate-300 dark:bg-slate-600 mx-1"></div>
                    <button onClick={() => traverse('FORWARD')} disabled={isAnimating} className="btn-outline text-xs">
                        Traverse &rarr;
                    </button>
                    {(mode === 'DOUBLY' || mode === 'DOUBLY_CIRCULAR') && (
                        <button onClick={() => traverse('BACKWARD')} disabled={isAnimating} className="btn-outline text-xs">
                            Traverse &larr;
                        </button>
                    )}
                    <button onClick={reset} className="ml-auto text-slate-400 hover:text-red-500"><RefreshCw size={16}/></button>
                </div>
            </div>

            {/* Visualization Area */}
            <div className="flex-1 flex flex-col md:flex-row gap-4 min-h-[300px]">
                {/* Canvas */}
                <div className="flex-[2] bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center p-8 overflow-x-auto relative">
                    
                    {/* Special Start Indicator for Doubly Circular */}
                    {mode === 'DOUBLY_CIRCULAR' && nodes.length > 0 && (
                        <div className="mr-4 flex flex-col items-center opacity-50">
                            <span className="text-[10px] font-mono mb-1 text-purple-400">TAIL</span>
                            <ArrowLeft size={20} />
                        </div>
                    )}
                    
                    {/* Nodes List */}
                    <div className="flex items-center min-w-max">
                        <AnimatePresence mode='popLayout'>
                            {nodes.map((node, index) => renderNode(node, index))}
                        </AnimatePresence>
                        {nodes.length === 0 && (
                            <div className="text-slate-400 flex flex-col items-center">
                                <div className="w-12 h-12 border-2 border-dashed border-slate-300 rounded-lg mb-2"></div>
                                <span className="text-sm">List is Empty</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Logs */}
                <div className="flex-1 bg-slate-900 rounded-xl border border-slate-700 p-4 overflow-y-auto max-h-[400px]">
                    <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-3 sticky top-0 bg-slate-900 pb-2 border-b border-slate-800">
                        Operation Logs
                    </h3>
                    <div className="space-y-2 font-mono text-sm">
                        {logs.length === 0 ? (
                            <span className="text-slate-600 italic">Ready...</span>
                        ) : (
                            logs.map((log, i) => (
                                <motion.div 
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="flex items-start gap-2 text-slate-300"
                                >
                                    <span className="text-emerald-500 mt-1">➜</span>
                                    <span>{log}</span>
                                </motion.div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
