
import React, { useState, useEffect, useRef, useCallback } from 'react';
import InkStains from './components/InkStains';
import FooterCredit from './components/FooterCredit';
import { Stain, SaveStatus } from './types';

const App: React.FC = () => {
  const [content, setContent] = useState<string>(localStorage.getItem('dumpShyt_content') || '');
  const [status, setStatus] = useState<SaveStatus>(SaveStatus.ABSORBING);
  const [stains, setStains] = useState<Stain[]>([]);
  const [isBurning, setIsBurning] = useState(false);
  const [isZenMode, setIsZenMode] = useState(false);
  const [charCount, setCharCount] = useState(0);
  
  // Fix: Use ReturnType<typeof setTimeout> to avoid NodeJS namespace issues in browser environment
  const saveTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Fix: Use ReturnType<typeof setTimeout> to avoid NodeJS namespace issues in browser environment
  const zenTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const createProceduralStain = useCallback(() => {
    const newStain: Stain = {
      id: Math.random().toString(36).substr(2, 9),
      size: 50 + Math.random() * 200,
      x: Math.random() * 100,
      y: Math.random() * 100,
      opacity: Math.random() * 0.08 + 0.02,
      scale: 0.5,
    };
    setStains(prev => [...prev, newStain]);
    
    // Animate scale in
    setTimeout(() => {
      setStains(prev => 
        prev.map(s => s.id === newStain.id ? { ...s, scale: 1 } : s)
      );
    }, 50);
  }, []);

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setContent(value);
    // Fix: Correct typo from BLEEDIN to BLEEDING
    setStatus(SaveStatus.BLEEDING);
    setIsZenMode(true);

    // Procedural Staining Logic
    const diff = value.length - content.length;
    if (diff > 0) {
      const newCharCount = charCount + diff;
      if (newCharCount > 80) {
        createProceduralStain();
        setCharCount(0);
      } else {
        setCharCount(newCharCount);
      }
    }

    // Zen Mode Reset
    if (zenTimeoutRef.current) clearTimeout(zenTimeoutRef.current);
    zenTimeoutRef.current = setTimeout(() => setIsZenMode(false), 2000);

    // Auto-save logic
    if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    saveTimeoutRef.current = setTimeout(() => {
      localStorage.setItem('dumpShyt_content', value);
      setStatus(SaveStatus.DRIED);
    }, 1000);
  };

  const burnItAll = () => {
    if (!window.confirm("Are you sure? This will destroy everything captured in the fibers.")) return;
    
    setIsBurning(true);
    setTimeout(() => {
      setContent('');
      localStorage.removeItem('dumpShyt_content');
      setStains([]);
      setCharCount(0);
      setIsBurning(false);
      setStatus(SaveStatus.ASH);
    }, 1500);
  };

  // Aging paper effect
  useEffect(() => {
    let age = 0;
    const interval = setInterval(() => {
      age += 0.05;
      const r = Math.max(200, 236 - age * 0.1);
      const g = Math.max(180, 232 - age * 0.2);
      const b = Math.max(150, 225 - age * 0.5);
      document.documentElement.style.setProperty('--paper', `rgb(${r}, ${g}, ${b})`);
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`min-h-screen flex flex-col relative ${isBurning ? 'burning' : ''}`}>
      <InkStains stains={stains} />
      
      <header className={`p-8 md:p-12 flex justify-between items-start z-40 transition-opacity duration-1000 mix-blend-multiply ${isZenMode ? 'opacity-0' : 'opacity-100'}`}>
        <div>
          <h1 className="font-['Space_Grotesk'] font-bold text-4xl md:text-7xl lowercase tracking-tighter ink-bleed-heavy">
            dumpShyt
          </h1>
          <div className={`text-[10px] uppercase tracking-[0.2em] mt-2 transition-colors duration-300 ${status === SaveStatus.BLEEDING ? 'text-[#ff3e00]' : 'text-black/60'}`}>
            Status: {status}
          </div>
        </div>
        
        <div className="text-right flex flex-col items-end">
          <div className="font-bold text-[10px] md:text-xs tracking-widest">[NO FOLDERS]</div>
          <div className="font-bold text-[10px] md:text-xs tracking-widest">[NO TITLES]</div>
          <button 
            onClick={burnItAll}
            className="mt-4 px-3 py-1 border border-black/40 text-[10px] uppercase tracking-widest hover:bg-[#ff3e00] hover:text-white hover:border-[#ff3e00] transition-all duration-300 opacity-60 hover:opacity-100"
          >
            [Burn it all]
          </button>
        </div>
      </header>

      <main className="flex-1 px-8 md:px-12 pb-12 z-30 flex flex-col">
        <textarea
          autoFocus
          spellCheck={false}
          value={content}
          onChange={handleInput}
          placeholder="Type until the noise stops. Everything is captured in the fibers."
          className="w-full h-full bg-transparent border-none outline-none resize-none font-['Space_Mono'] text-lg md:text-2xl leading-relaxed text-black/90 mix-blend-multiply ink-bleed-subtle placeholder:text-black/10"
        />
      </main>

      <div className={`fixed bottom-6 right-6 md:bottom-10 md:right-10 text-[10px] max-w-[180px] text-right text-black/40 leading-relaxed z-40 transition-opacity duration-1000 ${isZenMode ? 'opacity-0' : 'opacity-100'}`}>
        It is a one-page brain dump where you go to unload thoughts without organizing them. Close the tab. It stays here. Move on with your life.
      </div>

      <FooterCredit />
    </div>
  );
};

export default App;
