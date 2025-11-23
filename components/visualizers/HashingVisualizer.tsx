
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../GameContext';
import { DSMode } from '../../types';

export const HashingVisualizer: React.FC = () => {
    const { recordAction } = useGame();
    const SIZE = 7;
    // value can be number, null (empty), or 'DELETED'
    const [table, setTable] = useState<(number | null | 'DELETED')[]>(new Array(SIZE).fill(null));
    const [inputValue, setInputValue] = useState('');
    const [collisionMode, setCollisionMode] = useState<'LINEAR' | 'QUADRATIC'>('LINEAR');
    const [logs, setLogs] = useState<string[]>([]);
    const [highlightIdx, setHighlightIdx] = useState<number | null>(null);
    const [foundIdx, setFoundIdx] = useState<number | null>(null);
    const [isAnimating, setIsAnimating] = useState(false);

    const addLog = (l: string) => setLogs(p => [...p, l]);

    const hash = (key: number) => key % SIZE;

    const insert = async () => {
        if(isAnimating || !inputValue) return;
        const val = parseInt(inputValue);
        if(isNaN(val)) return;

        setIsAnimating(true);
        setLogs([]);
        setFoundIdx(null);
        addLog(`Request: Insert ${val}`);
        
        let idx = hash(val);
        addLog(`Hash(${val}) = ${val} % ${SIZE} = ${idx}`);
        
        setHighlightIdx(idx);
        await new Promise(r => setTimeout(r, 800));

        let i = 0;
        let currIdx = idx;

        // Probing
        // We can insert at NULL or DELETED spots
        while(table[currIdx] !== null && table[currIdx] !== 'DELETED') {
            addLog(`Collision at index ${currIdx} (Value: ${table[currIdx]})`);
            i++;
            if (i >= SIZE) {
                addLog("Table Full / Infinite Loop");
                setIsAnimating(false);
                return;
            }

            if(collisionMode === 'LINEAR') {
                currIdx = (idx + i) % SIZE;
                addLog(`Linear Probe: Try (${idx} + ${i}) % ${SIZE} = ${currIdx}`);
            } else {
                currIdx = (idx + i * i) % SIZE;
                addLog(`Quadratic Probe: Try (${idx} + ${i}²) % ${SIZE} = ${currIdx}`);
            }
            
            setHighlightIdx(currIdx);
            await new Promise(r => setTimeout(r, 800));
        }

        const newTable = [...table];
        newTable[currIdx] = val;
        setTable(newTable);
        addLog(`Inserted ${val} at index ${currIdx}`);
        recordAction('INSERT', DSMode.HASHING);
        setInputValue('');
        setHighlightIdx(null);
        setIsAnimating(false);
    };

    const search = async () => {
        if(isAnimating || !inputValue) return;
        const val = parseInt(inputValue);
        if(isNaN(val)) return;
        
        setIsAnimating(true);
        setLogs([]);
        setFoundIdx(null);
        addLog(`Request: Search ${val}`);
        
        let idx = hash(val);
        addLog(`Hash(${val}) = ${idx}`);
        
        let i = 0;
        let currIdx = idx;
        
        while(i < SIZE) {
            setHighlightIdx(currIdx);
            await new Promise(r => setTimeout(r, 600));

            if(table[currIdx] === null) {
                addLog(`Index ${currIdx} is Empty. Value not found.`);
                break;
            } 
            
            if(table[currIdx] === val) {
                addLog(`Found ${val} at index ${currIdx}!`);
                setFoundIdx(currIdx);
                setIsAnimating(false);
                return;
            }
            
            addLog(`Index ${currIdx} has ${table[currIdx]}. Probing next...`);
            
            i++;
            if(collisionMode === 'LINEAR') {
                currIdx = (idx + i) % SIZE;
            } else {
                currIdx = (idx + i * i) % SIZE;
            }
        }
        
        addLog("Value not found after full probe.");
        setHighlightIdx(null);
        setIsAnimating(false);
    };

    const deleteVal = async () => {
        if(isAnimating || !inputValue) return;
        const val = parseInt(inputValue);
        if(isNaN(val)) return;

        setIsAnimating(true);
        setLogs([]);
        setFoundIdx(null);
        addLog(`Request: Delete ${val}`);

        let idx = hash(val);
        let i = 0;
        let currIdx = idx;

        while(i < SIZE) {
             setHighlightIdx(currIdx);
             await new Promise(r => setTimeout(r, 500));
             
             if(table[currIdx] === null) {
                 addLog(`Reached Empty slot. ${val} not in table.`);
                 break;
             }
             
             if(table[currIdx] === val) {
                 addLog(`Found ${val} at ${currIdx}. Marking as DELETED.`);
                 const newTable = [...table];
                 newTable[currIdx] = 'DELETED';
                 setTable(newTable);
                 setHighlightIdx(null);
                 setIsAnimating(false);
                 return;
             }
             
             i++;
             if(collisionMode === 'LINEAR') currIdx = (idx + i) % SIZE;
             else currIdx = (idx + i * i) % SIZE;
        }

        addLog("Value not found.");
        setHighlightIdx(null);
        setIsAnimating(false);
    };

    return (
        <div className="flex flex-col h-full">
            <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm mb-4 flex gap-4 items-center border border-slate-200 dark:border-slate-700">
                <input 
                    type="number" 
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Val"
                    className="input-field w-24"
                />
                <select 
                    value={collisionMode} 
                    onChange={(e) => setCollisionMode(e.target.value as any)}
                    className="p-2 rounded bg-slate-100 dark:bg-slate-700 border-none outline-none text-sm"
                >
                    <option value="LINEAR">Linear Probing</option>
                    <option value="QUADRATIC">Quadratic Probing</option>
                </select>
                <button onClick={insert} disabled={isAnimating} className="btn-primary">Insert</button>
                <button onClick={search} disabled={isAnimating} className="btn-secondary">Search</button>
                <button onClick={deleteVal} disabled={isAnimating} className="btn-outline text-red-500 border-red-200">Delete</button>
                <button onClick={() => { setTable(new Array(SIZE).fill(null)); setLogs([]); setFoundIdx(null); }} className="btn-outline">Clear</button>
            </div>

            <div className="flex-1 flex flex-col md:flex-row gap-4">
                 <div className="flex-[2] bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col justify-center items-center p-8">
                    {table.map((val, idx) => (
                        <div key={idx} className="flex items-center w-full max-w-md mb-2">
                            <div className="w-12 h-12 flex items-center justify-center bg-slate-200 dark:bg-slate-700 font-mono text-xs text-slate-500 rounded-l border-r border-slate-300 dark:border-slate-600">
                                {idx}
                            </div>
                            <motion.div 
                                animate={{ 
                                    backgroundColor: foundIdx === idx ? '#10b981' : highlightIdx === idx ? '#f59e0b' : val === 'DELETED' ? '#ef4444' : val !== null ? '#3b82f6' : '#ffffff',
                                    color: (val !== null && val !== 'DELETED') || highlightIdx === idx ? '#fff' : val === 'DELETED' ? '#fff' : '#000'
                                }}
                                className={`flex-1 h-12 flex items-center pl-4 rounded-r border border-l-0 ${!val ? 'border-slate-300 dark:border-slate-600 dark:bg-slate-800' : ''} shadow-sm transition-colors`}
                            >
                                {val === 'DELETED' ? <span className="text-white italic text-xs">DELETED</span> : 
                                 val !== null ? val : <span className="text-slate-300 italic text-xs">Empty</span>}
                            </motion.div>
                        </div>
                    ))}
                 </div>
                 <div className="flex-1 bg-slate-900 rounded-xl p-4 overflow-y-auto max-h-[400px]">
                    <h3 className="text-slate-400 text-xs font-bold uppercase mb-2">Logs</h3>
                    {logs.map((l, i) => <div key={i} className="text-slate-300 text-sm mb-1">{'>'} {l}</div>)}
                </div>
            </div>
        </div>
    );
};
