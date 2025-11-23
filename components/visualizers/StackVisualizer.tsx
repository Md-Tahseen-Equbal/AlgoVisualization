
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '../GameContext';
import { DSMode } from '../../types';

type StackMode = 'OPERATIONS' | 'CONVERSION';

export const StackVisualizer: React.FC = () => {
  const { recordAction } = useGame();
  const [mode, setMode] = useState<StackMode>('OPERATIONS');
  const [stack, setStack] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState<string>('');
  const [expression, setExpression] = useState('(A+B)*C');
  const [postfixOutput, setPostfixOutput] = useState('');
  const [logs, setLogs] = useState<string[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState<number | null>(null);
  
  const MAX_SIZE = 7;

  const addLog = (text: string) => {
    setLogs(prev => [...prev, text]);
  };

  // Basic Stack Ops
  const push = async () => {
    if (isAnimating) return;
    if (!inputValue) return;
    setIsAnimating(true);
    setHighlightIndex(null);
    setLogs([]);
    addLog(`Request: Push ${inputValue}`);

    if (stack.length >= MAX_SIZE) {
        addLog(`Stack Overflow! Cannot push.`);
        setIsAnimating(false);
        return;
    }
    await new Promise(r => setTimeout(r, 400));
    setStack([...stack, inputValue]);
    setInputValue('');
    addLog(`${inputValue} pushed to Top.`);
    recordAction('PUSH', DSMode.STACK);
    setIsAnimating(false);
  };

  const pop = async () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setHighlightIndex(null);
    setLogs([]);
    addLog("Request: Pop");

    if (stack.length === 0) {
      addLog("Stack Underflow! Stack is empty.");
      setIsAnimating(false);
      return;
    }
    const val = stack[stack.length - 1];
    setHighlightIndex(stack.length - 1);
    addLog(`Popping Top element: ${val}...`);
    await new Promise(r => setTimeout(r, 600));
    setStack(stack.slice(0, -1));
    setHighlightIndex(null);
    addLog("Element Removed.");
    recordAction('POP', DSMode.STACK);
    setIsAnimating(false);
  };

  const search = async () => {
    if (isAnimating || !inputValue) return;
    setIsAnimating(true);
    setHighlightIndex(null);
    setLogs([]);
    addLog(`Request: Search for ${inputValue}`);
    
    let found = false;
    // Iterate backwards (Top to Bottom) for visual clarity of stack
    for(let i = stack.length - 1; i >= 0; i--) {
        setHighlightIndex(i);
        addLog(`Checking index ${i}: ${stack[i]} == ${inputValue}?`);
        await new Promise(r => setTimeout(r, 500));
        
        if (stack[i] === inputValue) {
            addLog(`Found ${inputValue} at index ${i}!`);
            found = true;
            break;
        }
    }
    
    if(!found) {
        setHighlightIndex(null);
        addLog(`${inputValue} not found in Stack.`);
    }
    setIsAnimating(false);
  };

  // Infix to Postfix Simulation
  const convertToPostfix = async () => {
    if(isAnimating) return;
    setIsAnimating(true);
    setStack([]);
    setLogs([]);
    setPostfixOutput('');
    addLog(`Converting Infix: ${expression} to Postfix`);

    let output = "";
    const localStack: string[] = [];
    const precedence: any = { '+': 1, '-': 1, '*': 2, '/': 2, '^': 3 };

    for (let i = 0; i < expression.length; i++) {
        const char = expression[i];
        addLog(`Scanning '${char}'`);
        
        if (/[A-Za-z0-9]/.test(char)) {
            output += char;
            setPostfixOutput(output);
            addLog(`Operand ${char}: Add to Output -> ${output}`);
        } else if (char === '(') {
            localStack.push(char);
            setStack([...localStack]);
            addLog(`'(': Push to stack`);
        } else if (char === ')') {
            addLog(`')': Pop until '('`);
            while (localStack.length > 0 && localStack[localStack.length - 1] !== '(') {
                output += localStack.pop();
                setPostfixOutput(output);
                setStack([...localStack]);
                await new Promise(r => setTimeout(r, 500));
            }
            localStack.pop(); // Remove '('
            setStack([...localStack]);
        } else {
            // Operator
            while (localStack.length > 0 && precedence[char] <= precedence[localStack[localStack.length - 1]]) {
                output += localStack.pop();
                setPostfixOutput(output);
                setStack([...localStack]);
                addLog(`Pop higher precedence op to Output`);
                await new Promise(r => setTimeout(r, 500));
            }
            localStack.push(char);
            setStack([...localStack]);
            addLog(`Push ${char} to Stack`);
        }
        await new Promise(r => setTimeout(r, 600));
    }

    while (localStack.length > 0) {
        output += localStack.pop();
        setPostfixOutput(output);
        setStack([...localStack]);
        addLog(`Pop remaining ops`);
        await new Promise(r => setTimeout(r, 400));
    }
    addLog(`Conversion Complete: ${output}`);
    setIsAnimating(false);
  };

  return (
    <div className="flex flex-col h-full">
       <div className="flex gap-2 mb-4 pb-4 border-b border-slate-200 dark:border-slate-700">
        <button onClick={() => setMode('OPERATIONS')} className={`btn-sm ${mode === 'OPERATIONS' ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>Stack Operations</button>
        <button onClick={() => setMode('CONVERSION')} className={`btn-sm ${mode === 'CONVERSION' ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-slate-700'}`}>Infix to Postfix</button>
      </div>

      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm mb-4 flex gap-4 items-center border border-slate-200 dark:border-slate-700">
        {mode === 'OPERATIONS' ? (
          <>
            <input 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Value"
              className="input-field w-24"
            />
            <button onClick={push} disabled={isAnimating} className="btn-primary">Push</button>
            <button onClick={pop} disabled={isAnimating} className="btn-secondary">Pop</button>
            <button onClick={search} disabled={isAnimating} className="btn-outline">Search</button>
          </>
        ) : (
          <>
             <input 
              value={expression}
              onChange={(e) => setExpression(e.target.value)}
              placeholder="(A+B)*C"
              className="input-field w-40"
            />
            <button onClick={convertToPostfix} disabled={isAnimating} className="btn-primary">Convert</button>
          </>
        )}
      </div>

      <div className="flex-1 flex flex-col md:flex-row gap-4 min-h-[300px]">
        <div className="flex-[2] bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col items-center justify-end p-8 relative">
            
            {mode === 'CONVERSION' && (
                <div className="absolute top-4 left-4 right-4 bg-white dark:bg-slate-800 p-3 rounded shadow border border-slate-200 dark:border-slate-700">
                    <span className="text-sm font-bold text-slate-500 block">Postfix Output:</span>
                    <span className="text-xl font-mono text-primary tracking-widest">{postfixOutput}</span>
                </div>
            )}

            <div className="border-l-4 border-r-4 border-b-4 border-slate-400 dark:border-slate-600 w-32 min-h-[300px] flex flex-col-reverse items-center p-2 bg-slate-200/50 dark:bg-slate-800/50 relative mt-16">
                <AnimatePresence>
                    {stack.map((val, idx) => (
                        <motion.div
                            key={`${idx}-${val}`}
                            initial={{ opacity: 0, y: -100 }}
                            animate={{ 
                                opacity: 1, 
                                y: 0,
                                backgroundColor: highlightIndex === idx ? '#f59e0b' : '#6366f1' 
                            }}
                            exit={{ opacity: 0, y: -50, scale: 0.8 }}
                            className="w-full h-10 text-white rounded mb-1 flex items-center justify-center font-bold shadow-md"
                        >
                            {val}
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
            <p className="mt-2 text-slate-500 font-mono text-xs">TOP</p>
        </div>

        <div className="flex-1 bg-slate-900 rounded-xl border border-slate-700 p-4 overflow-y-auto max-h-[400px]">
            <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-3 sticky top-0 bg-slate-900 pb-2 border-b border-slate-800">Log</h3>
            <div className="space-y-2 font-mono text-sm">
                {logs.map((log, i) => (
                    <motion.div key={i} initial={{opacity:0}} animate={{opacity:1}} className="text-slate-300">
                        <span className="text-indigo-500">➜</span> {log}
                    </motion.div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};
