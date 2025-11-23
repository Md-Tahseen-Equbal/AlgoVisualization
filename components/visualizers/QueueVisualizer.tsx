
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '../GameContext';
import { DSMode } from '../../types';

type QueueMode = 'SIMPLE' | 'CIRCULAR';

export const QueueVisualizer: React.FC = () => {
    const { recordAction } = useGame();
    const [mode, setMode] = useState<QueueMode>('SIMPLE');
    const [queue, setQueue] = useState<(string | null)[]>(new Array(6).fill(null));
    const [front, setFront] = useState(0);
    const [rear, setRear] = useState(-1);
    const [size, setSize] = useState(0);
    const [inputValue, setInputValue] = useState('');
    const [logs, setLogs] = useState<string[]>([]);
    const [isAnimating, setIsAnimating] = useState(false);
    const [highlightIndex, setHighlightIndex] = useState<number | null>(null);
    
    const CAPACITY = 6;

    const addLog = (text: string) => setLogs(prev => [...prev, text]);

    const enqueue = async () => {
        if (isAnimating || !inputValue) return;
        setIsAnimating(true);
        setHighlightIndex(null);
        addLog(`Request: Enqueue ${inputValue}`);

        if (mode === 'SIMPLE') {
            if (rear >= CAPACITY - 1) {
                addLog("Queue Overflow (Rear reached end)");
                setIsAnimating(false);
                return;
            }
        } else {
             if (size === CAPACITY) {
                addLog("Circular Queue Full!");
                setIsAnimating(false);
                return;
             }
        }

        await new Promise(r => setTimeout(r, 400));
        let newRear;
        if (mode === 'SIMPLE') {
            newRear = rear + 1;
        } else {
            newRear = (rear + 1) % CAPACITY;
        }

        const newQ = [...queue];
        newQ[newRear] = inputValue;
        setQueue(newQ);
        setRear(newRear);
        setSize(size + 1);
        
        addLog(`Enqueued ${inputValue} at index ${newRear}`);
        recordAction('ENQUEUE', DSMode.QUEUE);
        setInputValue('');
        setIsAnimating(false);
    };

    const dequeue = async () => {
        if (isAnimating) return;
        setIsAnimating(true);
        setHighlightIndex(null);
        addLog("Request: Dequeue");

        if (size === 0) {
            addLog("Queue Underflow (Empty)");
            setIsAnimating(false);
            return;
        }

        await new Promise(r => setTimeout(r, 400));
        const item = queue[front];
        setHighlightIndex(front);
        addLog(`Removing Front item: ${item}...`);
        await new Promise(r => setTimeout(r, 500));
        
        const newQ = [...queue];
        newQ[front] = null; // Visually remove
        setQueue(newQ);
        setHighlightIndex(null);
        
        addLog(`Dequeued ${item} from index ${front}`);
        
        if (mode === 'SIMPLE') {
             setFront(front + 1);
        } else {
             setFront((front + 1) % CAPACITY);
        }
        
        setSize(size - 1);
        
        // Reset for simple queue visual if empty
        if (mode === 'SIMPLE' && size - 1 === 0) {
            setFront(0);
            setRear(-1);
            addLog("Queue is now empty. Resetting pointers.");
        }
        recordAction('DEQUEUE', DSMode.QUEUE);
        setIsAnimating(false);
    };

    const search = async () => {
        if (isAnimating || !inputValue) return;
        setIsAnimating(true);
        setHighlightIndex(null);
        addLog(`Request: Search ${inputValue}`);

        if (size === 0) {
             addLog("Queue is empty.");
             setIsAnimating(false);
             return;
        }

        let found = false;
        let count = 0;
        let curr = front;
        
        while(count < size) {
            setHighlightIndex(curr);
            addLog(`Checking index ${curr}: ${queue[curr]} == ${inputValue}?`);
            await new Promise(r => setTimeout(r, 500));

            if(queue[curr] === inputValue) {
                addLog(`Found ${inputValue} at index ${curr}!`);
                found = true;
                break;
            }

            if(mode === 'SIMPLE') curr++;
            else curr = (curr + 1) % CAPACITY;
            
            count++;
        }

        if(!found) {
            setHighlightIndex(null);
            addLog(`${inputValue} not found in Queue.`);
        }
        setIsAnimating(false);
    };

    return (
        <div className="flex flex-col h-full">
            <div className="flex gap-2 mb-4 pb-4 border-b border-slate-200 dark:border-slate-700">
                <button onClick={() => { setMode('SIMPLE'); setQueue(new Array(6).fill(null)); setFront(0); setRear(-1); setSize(0); setLogs([]); }} className={`btn-sm ${mode === 'SIMPLE' ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>Simple Queue</button>
                <button onClick={() => { setMode('CIRCULAR'); setQueue(new Array(6).fill(null)); setFront(0); setRear(CAPACITY-1); setSize(0); setLogs([]); }} className={`btn-sm ${mode === 'CIRCULAR' ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>Circular Queue</button>
            </div>

            <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm mb-4 flex gap-4 items-center border border-slate-200 dark:border-slate-700">
                <input 
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Val"
                    className="input-field w-24"
                />
                <button onClick={enqueue} disabled={isAnimating} className="btn-primary">Enqueue</button>
                <button onClick={dequeue} disabled={isAnimating} className="btn-secondary">Dequeue</button>
                <button onClick={search} disabled={isAnimating} className="btn-outline">Search</button>
            </div>

            <div className="flex-1 flex flex-col md:flex-row gap-4">
                <div className="flex-[2] bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center p-8 relative overflow-hidden">
                    {mode === 'SIMPLE' ? (
                        <div className="flex gap-1 border-y-4 border-slate-300 dark:border-slate-600 p-4 min-w-[300px] min-h-[100px] justify-start bg-slate-100 dark:bg-black/20">
                            {queue.map((val, idx) => (
                                <div key={idx} className={`
                                    w-14 h-14 flex items-center justify-center border-2 rounded transition-colors duration-300
                                    ${highlightIndex === idx ? 'bg-yellow-400 border-yellow-500 scale-110 z-10' :
                                      idx === front && size > 0 ? 'border-green-500 bg-green-100 dark:bg-green-900' : 
                                      idx === rear && size > 0 ? 'border-blue-500 bg-blue-100 dark:bg-blue-900' : 'border-slate-300 dark:border-slate-600'} 
                                    relative
                                `}>
                                    <span className="font-bold text-lg dark:text-white">{val}</span>
                                    <span className="absolute -bottom-6 text-xs text-slate-500">{idx}</span>
                                    {idx === front && size > 0 && <span className="absolute -top-6 text-xs font-bold text-green-600">F</span>}
                                    {idx === rear && size > 0 && <span className="absolute -top-6 text-xs font-bold text-blue-600">R</span>}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="relative w-64 h-64">
                             {queue.map((val, idx) => {
                                 const angle = (idx / CAPACITY) * 2 * Math.PI - Math.PI / 2;
                                 const x = Math.cos(angle) * 100;
                                 const y = Math.sin(angle) * 100;
                                 return (
                                     <div key={idx} 
                                        className={`absolute w-12 h-12 flex items-center justify-center rounded-full border-2 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300
                                            ${highlightIndex === idx ? 'bg-yellow-400 border-yellow-500 scale-110 z-10' :
                                              idx === front && size > 0 ? 'border-green-500 bg-green-500/20' : 
                                              idx === rear && size > 0 ? 'border-blue-500 bg-blue-500/20' : 
                                              !val ? 'border-slate-300 dark:border-slate-700 border-dashed' : 'border-slate-500 bg-white dark:bg-slate-800'}
                                        `}
                                        style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)` }}
                                     >
                                         <span className="font-bold dark:text-white">{val}</span>
                                         <span className="absolute -bottom-5 text-[10px] text-slate-400">{idx}</span>
                                         {idx === front && size > 0 && <span className="absolute -top-5 text-[10px] font-bold text-green-500">F</span>}
                                         {idx === rear && size > 0 && <span className="absolute -top-5 text-[10px] font-bold text-blue-500">R</span>}
                                     </div>
                                 );
                             })}
                             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                 <div className="w-40 h-40 border border-dashed border-slate-300 rounded-full opacity-50"></div>
                             </div>
                        </div>
                    )}
                </div>
                
                <div className="flex-1 bg-slate-900 rounded-xl p-4 overflow-y-auto max-h-[400px]">
                    <h3 className="text-slate-400 text-xs font-bold uppercase mb-2">Logs</h3>
                    {logs.map((l, i) => <div key={i} className="text-slate-300 text-sm mb-1">{'>'} {l}</div>)}
                </div>
            </div>
        </div>
    );
};
