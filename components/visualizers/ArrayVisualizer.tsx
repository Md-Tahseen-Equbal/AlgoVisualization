
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Trash2, ArrowRight, RefreshCw, Grid3X3, List } from 'lucide-react';
import { useGame } from '../GameContext';
import { DSMode } from '../../types';

type ArrayMode = '1D' | '2D';

export const ArrayVisualizer: React.FC = () => {
  const { recordAction } = useGame();
  const [mode, setMode] = useState<ArrayMode>('1D');
  
  // 1D State
  const [array, setArray] = useState<number[]>([15, 8, 23, 4, 42]);
  
  // 2D State (Matrix)
  const [matrix, setMatrix] = useState<number[][]>([
    [10, 20, 30],
    [40, 50, 60],
    [70, 80, 90]
  ]);

  // Inputs
  const [inputValue, setInputValue] = useState<string>('');
  const [indexInput, setIndexInput] = useState<string>('');
  const [rowInput, setRowInput] = useState<string>('');
  const [colInput, setColInput] = useState<string>('');

  // Animation State
  const [highlightIndex, setHighlightIndex] = useState<number | null>(null);
  const [highlightCell, setHighlightCell] = useState<{r: number, c: number} | null>(null);
  const [foundCell, setFoundCell] = useState<{r: number, c: number} | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);

  const addLog = (text: string) => {
    setLogs(prev => [...prev, text]);
  };

  const resetHighlights = () => {
    setHighlightIndex(null);
    setHighlightCell(null);
    setFoundCell(null);
  };

  // --- 1D Operations ---

  const handle1DInsert = async () => {
    if (!inputValue || isAnimating) return;
    const num = parseInt(inputValue);
    const idx = indexInput ? parseInt(indexInput) : array.length;

    if (isNaN(num)) return;
    if (idx < 0 || idx > array.length) {
        addLog(`Error: Index ${idx} out of bounds.`);
        return;
    }

    setIsAnimating(true);
    resetHighlights();
    setLogs([]);
    addLog(`Request: Insert ${num} at index ${idx}`);
    
    // Visualize shifting if not appending
    if (idx < array.length) {
        addLog(`Shifting elements from index ${idx} to right...`);
        for (let i = array.length - 1; i >= idx; i--) {
            setHighlightIndex(i);
            await new Promise(r => setTimeout(r, 300));
        }
    }
    
    const newArr = [...array];
    newArr.splice(idx, 0, num);
    setArray(newArr);
    
    setHighlightIndex(idx);
    addLog(`Inserted ${num} at index ${idx}.`);
    await new Promise(r => setTimeout(r, 500));
    
    recordAction('INSERT', DSMode.ARRAY);

    setHighlightIndex(null);
    setInputValue('');
    setIndexInput('');
    setIsAnimating(false);
  };

  const handle1DDelete = async (idxParam?: number) => {
    if (isAnimating) return;
    let idx = idxParam;

    if (idx === undefined) {
        if (!indexInput) return;
        idx = parseInt(indexInput);
    }

    if (idx < 0 || idx >= array.length) {
        addLog(`Error: Index ${idx} out of bounds.`);
        return;
    }

    setIsAnimating(true);
    resetHighlights();
    setLogs([]);
    addLog(`Request: Delete element at index ${idx}`);
    
    setHighlightIndex(idx);
    addLog(`Target identified: ${array[idx]}`);
    await new Promise(r => setTimeout(r, 800));

    addLog(`Shifting elements left to fill gap...`);
    // Visual shift
    for (let i = idx + 1; i < array.length; i++) {
        setHighlightIndex(i);
        await new Promise(r => setTimeout(r, 200));
    }

    const newArr = array.filter((_, i) => i !== idx);
    setArray(newArr);
    
    setHighlightIndex(null);
    addLog(`Element removed.`);
    recordAction('DELETE', DSMode.ARRAY);
    setIndexInput('');
    setIsAnimating(false);
  };

  const handle1DSearch = async () => {
     if (!inputValue || isAnimating) return;
     const target = parseInt(inputValue);
     if (isNaN(target)) return;

     setIsAnimating(true);
     resetHighlights();
     setLogs([]);
     addLog(`Linear Search for ${target}`);

     let found = false;
     for(let i=0; i<array.length; i++) {
        setHighlightIndex(i);
        addLog(`Checking index ${i}: ${array[i]} == ${target}?`);
        await new Promise(r => setTimeout(r, 500));
        
        if(array[i] === target) {
            addLog(`Found at index ${i}!`);
            setHighlightIndex(i); // Keep highlighted
            found = true;
            break;
        }
     }
     
     if (!found) {
         setHighlightIndex(null);
         addLog(`Not found.`);
     }
     recordAction('SEARCH', DSMode.ARRAY);
     setIsAnimating(false);
  };

  // --- 2D Operations ---

  const validate2DInputs = () => {
      const r = parseInt(rowInput);
      const c = parseInt(colInput);
      if (isNaN(r) || isNaN(c)) {
          addLog("Error: Invalid Row or Column index.");
          return null;
      }
      if (r < 0 || r >= matrix.length || c < 0 || c >= matrix[0].length) {
          addLog(`Error: Index [${r}][${c}] out of bounds.`);
          return null;
      }
      return { r, c };
  };

  const handle2DUpdate = async () => {
    if (isAnimating || !inputValue) return;
    const val = parseInt(inputValue);
    if (isNaN(val)) return;

    const coords = validate2DInputs();
    if (!coords) return;

    setIsAnimating(true);
    resetHighlights();
    setLogs([]);
    addLog(`Request: Update [${coords.r}][${coords.c}] to ${val}`);

    setHighlightCell(coords);
    addLog(`Locating cell [${coords.r}][${coords.c}]...`);
    await new Promise(r => setTimeout(r, 800));

    const newMatrix = [...matrix.map(row => [...row])];
    newMatrix[coords.r][coords.c] = val;
    setMatrix(newMatrix);
    
    addLog(`Value updated successfully.`);
    await new Promise(r => setTimeout(r, 500));
    
    recordAction('UPDATE', DSMode.ARRAY);

    setHighlightCell(null);
    setInputValue('');
    setIsAnimating(false);
  };

  const handle2DDelete = async () => {
    if (isAnimating) return;
    const coords = validate2DInputs();
    if (!coords) return;

    setIsAnimating(true);
    resetHighlights();
    setLogs([]);
    addLog(`Request: Delete value at [${coords.r}][${coords.c}]`);

    setHighlightCell(coords);
    addLog(`Locating cell [${coords.r}][${coords.c}]...`);
    await new Promise(r => setTimeout(r, 800));

    const newMatrix = [...matrix.map(row => [...row])];
    newMatrix[coords.r][coords.c] = 0; // Using 0 to represent 'empty/default'
    setMatrix(newMatrix);

    addLog(`Cell [${coords.r}][${coords.c}] reset to 0.`);
    await new Promise(r => setTimeout(r, 500));
    setHighlightCell(null);
    setIsAnimating(false);
  };

  const handle2DSearch = async () => {
    if (isAnimating || !inputValue) return;
    const target = parseInt(inputValue);
    if (isNaN(target)) return;

    setIsAnimating(true);
    resetHighlights();
    setLogs([]);
    addLog(`Request: Search for ${target} in Matrix`);

    let found = false;
    for (let i = 0; i < matrix.length; i++) {
        for (let j = 0; j < matrix[i].length; j++) {
            setHighlightCell({r: i, c: j});
            addLog(`Checking [${i}][${j}]: ${matrix[i][j]} == ${target}?`);
            await new Promise(r => setTimeout(r, 400));

            if (matrix[i][j] === target) {
                addLog(`Found at [${i}][${j}]!`);
                setFoundCell({r: i, c: j});
                found = true;
                break;
            }
        }
        if (found) break;
    }

    if (!found) {
        addLog("Value not found in matrix.");
        setHighlightCell(null);
    }
    setIsAnimating(false);
  };

  const handle2DTraverse = async () => {
    if(isAnimating) return;
    setIsAnimating(true);
    resetHighlights();
    setLogs([]);
    addLog("Starting Row-major Traversal");

    for(let i=0; i<matrix.length; i++) {
      for(let j=0; j<matrix[i].length; j++) {
        setHighlightCell({r: i, c: j});
        addLog(`Visiting Cell [${i}][${j}] = ${matrix[i][j]}`);
        await new Promise(r => setTimeout(r, 500));
      }
    }
    setHighlightCell(null);
    addLog("Traversal Complete");
    setIsAnimating(false);
  };

  return (
    <div className="flex flex-col h-full w-full">
      {/* Mode Selector */}
      <div className="flex gap-2 mb-4 pb-4 border-b border-slate-200 dark:border-slate-700">
        <button 
            onClick={() => { setMode('1D'); resetHighlights(); setLogs([]); }} 
            className={`btn-sm flex items-center gap-2 ${mode === '1D' ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-slate-700'}`}
        >
            <List size={16} /> 1D Array
        </button>
        <button 
            onClick={() => { setMode('2D'); resetHighlights(); setLogs([]); }} 
            className={`btn-sm flex items-center gap-2 ${mode === '2D' ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-slate-700'}`}
        >
            <Grid3X3 size={16} /> 2D Matrix
        </button>
      </div>

      {/* Controls */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm mb-4 border border-slate-200 dark:border-slate-700">
        <div className="flex flex-wrap gap-4 items-center">
            {/* Common Input */}
            <input 
              type="number" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Value"
              className="input-field w-24"
            />

            {mode === '1D' ? (
                <>
                    <input 
                      type="number" 
                      value={indexInput}
                      onChange={(e) => setIndexInput(e.target.value)}
                      placeholder="Index (Opt)"
                      className="input-field w-28"
                    />
                    <div className="h-8 w-px bg-slate-300 dark:bg-slate-600 mx-2"></div>
                    <button onClick={handle1DInsert} disabled={isAnimating} className="btn-primary" title="Insert">
                        <Plus size={16} /> Insert
                    </button>
                    <button onClick={() => handle1DDelete()} disabled={isAnimating} className="btn-secondary bg-red-600 hover:bg-red-700" title="Delete">
                        <Trash2 size={16} /> Delete
                    </button>
                    <button onClick={handle1DSearch} disabled={isAnimating} className="btn-outline" title="Search">
                        <Search size={16} /> Search
                    </button>
                </>
            ) : (
                <>
                    <input 
                      type="number" 
                      value={rowInput}
                      onChange={(e) => setRowInput(e.target.value)}
                      placeholder="Row Idx"
                      className="input-field w-24"
                    />
                    <input 
                      type="number" 
                      value={colInput}
                      onChange={(e) => setColInput(e.target.value)}
                      placeholder="Col Idx"
                      className="input-field w-24"
                    />
                    <div className="h-8 w-px bg-slate-300 dark:bg-slate-600 mx-2"></div>
                    <button onClick={handle2DUpdate} disabled={isAnimating} className="btn-primary">
                        <Plus size={16} /> Insert/Update
                    </button>
                    <button onClick={handle2DDelete} disabled={isAnimating} className="btn-secondary bg-red-600 hover:bg-red-700">
                        <Trash2 size={16} /> Delete
                    </button>
                    <button onClick={handle2DSearch} disabled={isAnimating} className="btn-outline">
                         <Search size={16} /> Search
                    </button>
                    <button onClick={handle2DTraverse} disabled={isAnimating} className="btn-outline text-xs">
                        <ArrowRight size={16} /> Traverse
                    </button>
                </>
            )}
             <button onClick={() => { 
                 if(mode==='1D') setArray([10, 20, 30, 40, 50]); 
                 else setMatrix([[1,2,3],[4,5,6],[7,8,9]]);
                 resetHighlights();
                 setLogs([]);
             }} className="ml-auto text-slate-400 hover:text-blue-500" title="Reset Data">
                <RefreshCw size={16}/>
            </button>
        </div>
      </div>

      {/* Visualization Area */}
      <div className="flex-1 flex flex-col md:flex-row gap-4 min-h-[400px]">
        {/* Canvas */}
        <div className="flex-[2] bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center relative overflow-hidden p-8">
            {mode === '1D' ? (
              <div className="flex flex-wrap justify-center gap-2 items-center">
                  <AnimatePresence mode="popLayout">
                      {array.map((val, idx) => (
                          <motion.div 
                              key={`${idx}-${val}`} 
                              layout
                              initial={{ opacity: 0, scale: 0.5, y: 20 }}
                              animate={{ 
                                  opacity: 1, 
                                  scale: highlightIndex === idx ? 1.15 : 1, 
                                  y: 0,
                                  backgroundColor: highlightIndex === idx ? '#f59e0b' : '#3b82f6',
                                  boxShadow: highlightIndex === idx ? '0 0 15px rgba(245, 158, 11, 0.5)' : '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                              }}
                              exit={{ opacity: 0, scale: 0 }}
                              transition={{ duration: 0.3 }}
                              className="w-16 h-16 flex flex-col items-center justify-center rounded-lg text-white font-bold text-xl relative cursor-pointer"
                              onClick={() => handle1DDelete(idx)}
                              title={`Index: ${idx}, Value: ${val}`}
                          >
                              {val}
                              <span className="absolute -bottom-6 text-[10px] text-slate-500 font-mono">idx:{idx}</span>
                          </motion.div>
                      ))}
                  </AnimatePresence>
                  {array.length === 0 && (
                      <div className="text-slate-400 italic">Array is empty</div>
                  )}
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                 {/* Column Indices */}
                 <div className="flex gap-2 ml-8">
                     {matrix[0].map((_, c) => (
                         <div key={c} className="w-16 text-center text-xs text-slate-400 font-mono">Col {c}</div>
                     ))}
                 </div>
                 
                 {matrix.map((row, rIdx) => (
                    <div key={rIdx} className="flex gap-2 items-center">
                        {/* Row Index */}
                        <div className="w-6 text-right text-xs text-slate-400 font-mono">Row {rIdx}</div>
                        
                        {row.map((val, cIdx) => {
                             const isHighlighted = highlightCell?.r === rIdx && highlightCell?.c === cIdx;
                             const isFound = foundCell?.r === rIdx && foundCell?.c === cIdx;
                             
                             return (
                                <motion.div
                                  key={`${rIdx}-${cIdx}`}
                                  animate={{
                                    backgroundColor: isFound ? '#10b981' : isHighlighted ? '#f59e0b' : '#475569',
                                    scale: isHighlighted || isFound ? 1.1 : 1,
                                    borderColor: isHighlighted ? '#fbbf24' : 'transparent'
                                  }}
                                  className="w-16 h-16 flex items-center justify-center text-white font-bold text-lg rounded shadow-md border-2 border-slate-600/50 cursor-pointer hover:border-blue-400/50 transition-colors"
                                  onClick={() => {
                                      setRowInput(rIdx.toString());
                                      setColInput(cIdx.toString());
                                      setInputValue(val.toString());
                                  }}
                                >
                                  {val}
                                </motion.div>
                             );
                        })}
                    </div>
                 ))}
              </div>
            )}
        </div>

        {/* Logs */}
        <div className="flex-1 bg-slate-900 rounded-xl border border-slate-700 p-4 overflow-y-auto max-h-[400px]">
            <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-3 sticky top-0 bg-slate-900 pb-2 border-b border-slate-800 flex items-center gap-2">
                <List size={12}/> Algorithm Steps
            </h3>
            <div className="space-y-2 font-mono text-sm">
                {logs.length === 0 && <span className="text-slate-600 italic text-xs">Ready for operations...</span>}
                {logs.map((log, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-start gap-2 text-slate-300"
                    >
                        <span className="text-blue-500 mt-1">➜</span>
                        <span>{log}</span>
                    </motion.div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};
