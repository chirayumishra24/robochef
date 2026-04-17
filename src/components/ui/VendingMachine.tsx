'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

const VENDING_ITEMS = [
  { id: 'burger', emoji: '🍔', name: 'Burger', code: 'A1', price: '₹120' },
  { id: 'pizza', emoji: '🍕', name: 'Pizza', code: 'A2', price: '₹150' },
  { id: 'fries', emoji: '🍟', name: 'Fries', code: 'A3', price: '₹80' },
  { id: 'sandwich', emoji: '🥪', name: 'Sandwich', code: 'B1', price: '₹100' },
  { id: 'pancakes', emoji: '🥞', name: 'Pancakes', code: 'B2', price: '₹110' },
  { id: 'sushi', emoji: '🍣', name: 'Sushi', code: 'B3', price: '₹200' },
  { id: 'taco', emoji: '🌮', name: 'Taco', code: 'C1', price: '₹90' },
  { id: 'donut', emoji: '🍩', name: 'Donut', code: 'C2', price: '₹60' },
  { id: 'icecream', emoji: '🍦', name: 'Ice Cream', code: 'C3', price: '₹70' },
];

type MachineState = 'idle' | 'selected' | 'processing' | 'dispensing' | 'done';

export function VendingMachine() {
  const [selectedItem, setSelectedItem] = useState<typeof VENDING_ITEMS[0] | null>(null);
  const [machineState, setMachineState] = useState<MachineState>('idle');
  const [dispensedItems, setDispensedItems] = useState<string[]>([]);
  const [processingStep, setProcessingStep] = useState(0);

  const PROCESSING_STEPS = [
    'Scanning order...',
    'Locating item...',
    'Preparing food...',
    'Quality check...',
    'Ready to dispense!',
  ];

  const handleSelect = (item: typeof VENDING_ITEMS[0]) => {
    if (machineState !== 'idle' && machineState !== 'selected') return;
    setSelectedItem(item);
    setMachineState('selected');
  };

  const handleDispense = () => {
    if (!selectedItem || (machineState !== 'selected')) return;
    setMachineState('processing');
    setProcessingStep(0);

    // Animate through processing steps
    let step = 0;
    const stepInterval = setInterval(() => {
      step++;
      setProcessingStep(step);
      if (step >= PROCESSING_STEPS.length - 1) {
        clearInterval(stepInterval);
        setTimeout(() => {
          setMachineState('dispensing');
          setTimeout(() => {
            setMachineState('done');
            setDispensedItems(prev => [...prev, selectedItem.emoji]);
            confetti({
              particleCount: 80,
              spread: 60,
              origin: { y: 0.7, x: 0.5 },
              colors: ['#f97316', '#facc15', '#22c55e', '#3b82f6'],
            });
            setTimeout(() => {
              setMachineState('idle');
              setSelectedItem(null);
            }, 2500);
          }, 1500);
        }, 600);
      }
    }, 700);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel p-6 md:p-8 overflow-hidden relative"
    >
      <h3 className="text-2xl font-black text-slate-800 mb-6 flex items-center gap-3">
        <span className="text-3xl">🏭</span> RoboChef Vending Machine Simulator
      </h3>

      <div className="flex justify-center">
        {/* ====== THE VENDING MACHINE ====== */}
        <div className="w-full max-w-lg">
          {/* Machine Body */}
          <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-[6px] border-slate-700"
            style={{
              background: 'linear-gradient(180deg, #1e293b 0%, #0f172a 100%)',
            }}
          >
            {/* Top Brand Bar */}
            <div className="bg-gradient-to-r from-brand-orange via-orange-400 to-brand-yellow px-6 py-3 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-white/10 animate-pulse" />
              <p className="font-black text-white text-xl tracking-[0.3em] uppercase relative z-10 drop-shadow-lg">
                🤖 ROBOCHEF 3000
              </p>
              <p className="text-white/70 text-xs font-bold tracking-widest relative z-10">AUTOMATED FOOD DISPENSING SYSTEM</p>
            </div>

            {/* Display Window with Items */}
            <div className="p-4">
              <div className="bg-gradient-to-b from-sky-100 via-sky-50 to-white rounded-2xl border-4 border-slate-500 p-3 relative overflow-hidden shadow-inner">
                {/* Shelf reflection */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-transparent pointer-events-none z-10 rounded-2xl" />

                {/* Item Grid - 3x3 */}
                <div className="grid grid-cols-3 gap-2 relative z-0">
                  {VENDING_ITEMS.map((item) => {
                    const isSelected = selectedItem?.id === item.id;
                    const isProcessing = machineState === 'processing' && isSelected;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleSelect(item)}
                        disabled={machineState === 'processing' || machineState === 'dispensing' || machineState === 'done'}
                        className={`relative p-3 rounded-xl text-center flex flex-col items-center gap-1 transition-all duration-300 group ${
                          isSelected
                            ? 'bg-brand-orange/20 ring-[3px] ring-brand-orange shadow-lg scale-[1.05]'
                            : 'bg-white/80 hover:bg-white hover:shadow-md hover:scale-[1.03]'
                        } ${isProcessing ? 'animate-pulse' : ''}`}
                      >
                        {/* Item code badge */}
                        <span className="absolute top-1 left-1.5 text-[10px] font-black text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded-md">
                          {item.code}
                        </span>
                        <span className="text-3xl mt-2 group-hover:scale-110 transition-transform">{item.emoji}</span>
                        <span className="text-[11px] font-black text-slate-700 leading-tight">{item.name}</span>
                        <span className="text-[10px] font-bold text-brand-green">{item.price}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Glass reflection overlay */}
                <div className="absolute inset-0 pointer-events-none z-20 rounded-2xl"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 30%, transparent 70%, rgba(255,255,255,0.1) 100%)',
                  }}
                />

                {/* Shelf dividers */}
                <div className="absolute left-3 right-3 top-[33.3%] h-[2px] bg-slate-300/60 z-10 rounded" />
                <div className="absolute left-3 right-3 top-[66.6%] h-[2px] bg-slate-300/60 z-10 rounded" />
              </div>
            </div>

            {/* Control Panel */}
            <div className="px-4 pb-4">
              <div className="bg-slate-800/80 border-2 border-slate-600 rounded-2xl p-4">
                <div className="grid grid-cols-[1fr,auto] gap-4 items-center">
                  {/* LCD Screen */}
                  <div className="bg-black rounded-xl p-3 border-2 border-slate-600 font-mono min-h-[80px] flex flex-col justify-center relative overflow-hidden">
                    {/* CRT scanline effect */}
                    <div className="absolute inset-0 pointer-events-none opacity-10"
                      style={{
                        backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,0,0.1) 2px, rgba(0,255,0,0.1) 4px)',
                      }}
                    />

                    <AnimatePresence mode="wait">
                      {machineState === 'idle' && (
                        <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                          <p className="text-green-400 text-xs font-bold">READY</p>
                          <p className="text-green-300/60 text-[10px] mt-1">SELECT AN ITEM ▶</p>
                        </motion.div>
                      )}
                      {machineState === 'selected' && selectedItem && (
                        <motion.div key="selected" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                          <p className="text-green-400 text-xs font-bold">SELECTED: {selectedItem.code}</p>
                          <p className="text-cyan-400 text-sm font-bold mt-0.5">{selectedItem.emoji} {selectedItem.name}</p>
                          <p className="text-green-300/60 text-[10px] mt-1">PRESS DISPENSE ▶</p>
                        </motion.div>
                      )}
                      {machineState === 'processing' && (
                        <motion.div key="processing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                          <p className="text-yellow-400 text-xs font-bold animate-pulse">⚙️ PROCESSING...</p>
                          <p className="text-yellow-300 text-[11px] font-bold mt-1">{PROCESSING_STEPS[processingStep]}</p>
                          {/* Progress bar */}
                          <div className="mt-2 w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
                            <motion.div
                              className="h-full bg-yellow-400 rounded-full"
                              initial={{ width: '0%' }}
                              animate={{ width: `${((processingStep + 1) / PROCESSING_STEPS.length) * 100}%` }}
                              transition={{ duration: 0.5 }}
                            />
                          </div>
                        </motion.div>
                      )}
                      {machineState === 'dispensing' && selectedItem && (
                        <motion.div key="dispensing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                          <p className="text-cyan-400 text-xs font-bold">📦 DISPENSING...</p>
                          <p className="text-white text-sm font-bold mt-0.5">{selectedItem.emoji} {selectedItem.name}</p>
                        </motion.div>
                      )}
                      {machineState === 'done' && selectedItem && (
                        <motion.div key="done" initial={{ opacity: 0 }} animate={{ opacity: [0, 1] }} exit={{ opacity: 0 }}>
                          <p className="text-green-400 text-xs font-bold">✅ COMPLETE!</p>
                          <p className="text-green-300 text-sm font-bold mt-0.5">Enjoy your {selectedItem.name}!</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Keypad & Dispense Button */}
                  <div className="flex flex-col gap-2">
                    {/* Mini keypad dots (decorative) */}
                    <div className="grid grid-cols-3 gap-1">
                      {[1,2,3,4,5,6,7,8,9].map(n => (
                        <div key={n} className="w-6 h-6 bg-slate-600 rounded-lg border border-slate-500 flex items-center justify-center text-[10px] font-bold text-slate-400 hover:bg-slate-500 transition cursor-pointer">
                          {n}
                        </div>
                      ))}
                    </div>
                    {/* Dispense button */}
                    <button
                      onClick={handleDispense}
                      disabled={machineState !== 'selected'}
                      className={`w-full py-2 rounded-xl font-black text-sm tracking-wider uppercase transition-all border-2 ${
                        machineState === 'selected'
                          ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white border-green-400 shadow-lg shadow-green-500/30 hover:scale-105 animate-pulse'
                          : 'bg-slate-700 text-slate-500 border-slate-600 cursor-not-allowed'
                      }`}
                    >
                      Dispense
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Dispensing Slot */}
            <div className="px-4 pb-4">
              <div className="bg-black rounded-2xl border-4 border-slate-600 h-24 relative overflow-hidden">
                {/* Slot interior */}
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-black" />
                
                {/* Flap */}
                <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-slate-600 to-slate-700 border-b-2 border-slate-500" />

                {/* Dispensed item animation */}
                <AnimatePresence>
                  {(machineState === 'dispensing' || machineState === 'done') && selectedItem && (
                    <motion.div
                      initial={{ y: -60, opacity: 0, scale: 0.5 }}
                      animate={{ y: 10, opacity: 1, scale: 1 }}
                      exit={{ y: 60, opacity: 0 }}
                      transition={{ type: 'spring', bounce: 0.4, duration: 0.8 }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <div className="bg-white/10 backdrop-blur-sm rounded-xl px-6 py-3 flex items-center gap-3 border border-white/20">
                        <span className="text-4xl">{selectedItem.emoji}</span>
                        <span className="text-white font-black text-sm">{selectedItem.name}</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Empty slot indicator */}
                {machineState !== 'dispensing' && machineState !== 'done' && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <p className="text-slate-700 text-xs font-bold tracking-widest">▼ PICKUP HERE ▼</p>
                  </div>
                )}
              </div>
            </div>

            {/* Status LEDs */}
            <div className="px-4 pb-4 flex items-center justify-between">
              <div className="flex gap-3">
                <div className="flex items-center gap-1.5">
                  <div className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    machineState === 'idle' || machineState === 'selected' ? 'bg-green-400 shadow-[0_0_8px_#22c55e]' : 'bg-slate-600'
                  }`} />
                  <span className="text-[10px] font-bold text-slate-500">POWER</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    machineState === 'processing' ? 'bg-yellow-400 shadow-[0_0_8px_#facc15] animate-pulse' : 'bg-slate-600'
                  }`} />
                  <span className="text-[10px] font-bold text-slate-500">BUSY</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    machineState === 'done' ? 'bg-blue-400 shadow-[0_0_8px_#3b82f6]' : 'bg-slate-600'
                  }`} />
                  <span className="text-[10px] font-bold text-slate-500">READY</span>
                </div>
              </div>
              <span className="text-[10px] font-bold text-slate-600">SN: RC-3000-MK2</span>
            </div>
          </div>

          {/* Machine shadow/base */}
          <div className="h-3 mx-4 bg-slate-800/30 rounded-b-3xl blur-sm" />

          {/* Dispensed items history */}
          {dispensedItems.length > 0 && (
            <div className="mt-6 bg-slate-50 rounded-2xl p-4 border border-slate-200">
              <p className="font-bold text-slate-500 text-sm mb-2">🧾 Items dispensed today:</p>
              <div className="flex flex-wrap gap-2">
                {dispensedItems.map((emoji, i) => (
                  <motion.span
                    key={i}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-3xl bg-white rounded-xl p-2 shadow-sm border border-slate-100"
                  >
                    {emoji}
                  </motion.span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
