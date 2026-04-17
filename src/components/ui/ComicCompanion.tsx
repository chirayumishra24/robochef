'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, X, ChevronLeft, ChevronRight } from 'lucide-react';

// --- Chapter Dialogue Data ---
export const CHAPTER_DIALOGUES: Record<string, string[]> = {
  '/': [
    "Hey inventor! I'm RoboBurger! 🍔 Welcome to the Future Food Factory!",
    "Pick a chapter from the map to start your journey with me!",
    "We'll learn about robots, food machines, and how to invent cool stuff!",
  ],
  '/1.1': [
    "Hi there! Did you know restaurants serve THOUSANDS of meals every day?",
    "Imagine waiting forever for your food... boring, right? That's where I come in!",
    "I'm RoboBurger — a machine that can cook burgers all by myself! Pretty cool, huh?",
    "I can toast buns, add sauce, stack ingredients, and serve a perfect burger every time!",
  ],
  '/1.2': [
    "Time for a video! Grab some phantom popcorn! 🍿",
    "Watch closely and see how I was born — from an idea to a real machine!",
    "Pay attention to HOW the machine works. You'll need it later for the quiz!",
  ],
  '/1.3': [
    "Quiz time! Let's see how much you remember! 🧠",
    "Don't worry if you get one wrong — every inventor learns from mistakes!",
    "Get all the answers right and earn a Brownie Point! 🍪",
  ],
  '/2.1': [
    "Alright, inventor! Here's the BIG challenge! 🎯",
    "I can make burgers... but what about pizza? Or sandwiches? Or pancakes?",
    "YOUR mission: Design a machine that can cook MANY foods, not just one!",
    "Pick your menu items and get creative with your team!",
  ],
  '/2.2': [
    "Mystery cards! Flip them over to discover real-world food problems! 🕵️",
    "Each card shows a problem that YOUR invention could solve!",
    "Now it's presentation time — tell everyone about your amazing machine!",
  ],
  '/2.3': [
    "WOW! You did it! You completed the entire Future Food Factory! 🎉",
    "Remember: big inventions start with simple ideas — like making a faster burger!",
    "You're now an official RoboChef Inventor! I'm so proud of you! 🏆",
  ],
};

// --- CSS Comic RoboBurger Character ---
function ComicCharacter({ isSpeaking }: { isSpeaking: boolean }) {
  return (
    <div className="relative w-20 h-20 select-none flex-shrink-0">
      {/* Glow ring when speaking */}
      {isSpeaking && (
        <motion.div
          className="absolute -inset-2 rounded-full bg-brand-yellow/40"
          animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ repeat: Infinity, duration: 1.2 }}
        />
      )}
      {/* Main body - burger shape */}
      <div className="relative w-20 h-20 rounded-full border-[4px] border-slate-800 bg-gradient-to-b from-amber-400 to-amber-500 shadow-xl overflow-hidden flex items-center justify-center">
        {/* Top bun highlight */}
        <div className="absolute top-1 left-3 right-3 h-3 rounded-full bg-amber-300/60" />
        {/* Face */}
        <div className="relative z-10 flex flex-col items-center mt-1">
          {/* Eyes */}
          <div className="flex gap-3 mb-1">
            <motion.div
              className="w-3.5 h-4 bg-slate-800 rounded-full relative"
              animate={isSpeaking ? { scaleY: [1, 0.3, 1] } : {}}
              transition={{ repeat: Infinity, duration: 2.5, repeatDelay: 1 }}
            >
              <div className="absolute top-0.5 left-0.5 w-1.5 h-1.5 bg-white rounded-full" />
            </motion.div>
            <motion.div
              className="w-3.5 h-4 bg-slate-800 rounded-full relative"
              animate={isSpeaking ? { scaleY: [1, 0.3, 1] } : {}}
              transition={{ repeat: Infinity, duration: 2.5, repeatDelay: 1, delay: 0.1 }}
            >
              <div className="absolute top-0.5 left-0.5 w-1.5 h-1.5 bg-white rounded-full" />
            </motion.div>
          </div>
          {/* Mouth */}
          <motion.div
            className="w-5 h-2.5 rounded-b-full bg-red-500 border-2 border-slate-800 overflow-hidden"
            animate={isSpeaking ? { scaleY: [1, 1.5, 0.8, 1.2, 1] } : {}}
            transition={{ repeat: Infinity, duration: 0.4 }}
          >
            <div className="w-full h-1 bg-pink-300 mt-0.5" />
          </motion.div>
        </div>
        {/* Cheese slice sticking out */}
        <div className="absolute bottom-2 -right-1 w-5 h-2 bg-yellow-300 border-2 border-slate-800 rotate-[-15deg] rounded-sm" />
        {/* Lettuce peeking */}
        <div className="absolute bottom-3 -left-1 w-4 h-2 bg-green-400 border-2 border-slate-800 rotate-[10deg] rounded-full" />
      </div>
      {/* Chef hat */}
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
        <div className="w-10 h-5 bg-white border-[3px] border-slate-800 rounded-t-full relative">
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-12 h-2 bg-white border-[3px] border-slate-800 rounded-sm" />
        </div>
      </div>
    </div>
  );
}

// --- Main Companion Component ---
interface ComicCompanionProps {
  chapterPath: string;
}

export function ComicCompanion({ chapterPath }: ComicCompanionProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const synthRef = useRef<SpeechSynthesisUtterance | null>(null);

  const dialogues = CHAPTER_DIALOGUES[chapterPath] || CHAPTER_DIALOGUES['/'];
  const currentLine = dialogues[dialogueIndex] || dialogues[0];

  // Reset dialogue when chapter changes
  useEffect(() => {
    setDialogueIndex(0);
    setIsMinimized(false);
    stopSpeaking();
  }, [chapterPath]);

  const stopSpeaking = useCallback(() => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  const speak = useCallback((text: string) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    stopSpeaking();

    // Clean emojis from the text for TTS
    const cleanText = text.replace(/[\u{1F600}-\u{1F9FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]|[\u{1F1E0}-\u{1F1FF}]|[\u{1FA00}-\u{1FA6F}]|[\u{1FA70}-\u{1FAFF}]/gu, '').trim();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 0.95;
    utterance.pitch = 1.3; // Slightly high pitch for a fun character voice
    utterance.volume = 1;

    // Try to pick a fun voice
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(v =>
      v.name.includes('Google') && v.lang.startsWith('en')
    ) || voices.find(v => v.lang.startsWith('en'));
    if (preferredVoice) utterance.voice = preferredVoice;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    synthRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }, [stopSpeaking]);

  const toggleSpeak = () => {
    if (isSpeaking) {
      stopSpeaking();
    } else {
      speak(currentLine);
    }
  };

  const nextLine = () => {
    stopSpeaking();
    setDialogueIndex(prev => Math.min(prev + 1, dialogues.length - 1));
  };

  const prevLine = () => {
    stopSpeaking();
    setDialogueIndex(prev => Math.max(prev - 1, 0));
  };

  if (!isOpen) {
    return (
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-gradient-to-br from-amber-400 to-amber-500 border-4 border-slate-800 shadow-2xl flex items-center justify-center text-2xl hover:scale-110 transition-transform"
        title="Open RoboBurger"
      >
        🍔
      </motion.button>
    );
  }

  if (isMinimized) {
    return (
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed bottom-6 right-6 z-50 cursor-pointer"
        onClick={() => setIsMinimized(false)}
      >
        <ComicCharacter isSpeaking={false} />
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      className="fixed bottom-6 right-6 z-50 flex items-end gap-3 max-w-[420px]"
    >
      {/* Speech Bubble */}
      <motion.div
        key={dialogueIndex}
        initial={{ opacity: 0, scale: 0.8, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.3, type: 'spring' }}
        className="relative bg-white rounded-3xl border-[4px] border-slate-800 p-5 shadow-2xl"
        style={{
          backgroundImage: 'radial-gradient(circle, #e2e8f0 1px, transparent 1px)',
          backgroundSize: '8px 8px',
          backgroundColor: '#ffffff',
        }}
      >
        {/* Close / Minimize controls */}
        <div className="absolute -top-3 -right-3 flex gap-1">
          <button
            onClick={() => setIsMinimized(true)}
            className="w-7 h-7 bg-brand-yellow border-[3px] border-slate-800 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
            title="Minimize"
          >
            <span className="text-slate-800 text-xs font-black">—</span>
          </button>
          <button
            onClick={() => { stopSpeaking(); setIsOpen(false); }}
            className="w-7 h-7 bg-red-400 border-[3px] border-slate-800 rounded-full flex items-center justify-center hover:scale-110 transition-transform"
            title="Close"
          >
            <X className="w-3 h-3 text-white stroke-[3px]" />
          </button>
        </div>

        {/* Dialogue text */}
        <p className="text-slate-800 font-bold text-base leading-relaxed mb-3 pr-6">
          {currentLine}
        </p>

        {/* Controls row */}
        <div className="flex items-center justify-between">
          <div className="flex gap-1.5">
            <button
              onClick={prevLine}
              disabled={dialogueIndex === 0}
              className="w-8 h-8 rounded-full bg-slate-100 border-2 border-slate-300 flex items-center justify-center disabled:opacity-30 hover:bg-slate-200 transition"
            >
              <ChevronLeft className="w-4 h-4 text-slate-700" />
            </button>
            <button
              onClick={nextLine}
              disabled={dialogueIndex === dialogues.length - 1}
              className="w-8 h-8 rounded-full bg-slate-100 border-2 border-slate-300 flex items-center justify-center disabled:opacity-30 hover:bg-slate-200 transition"
            >
              <ChevronRight className="w-4 h-4 text-slate-700" />
            </button>
          </div>

          <span className="text-xs font-bold text-slate-400">
            {dialogueIndex + 1}/{dialogues.length}
          </span>

          <button
            onClick={toggleSpeak}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-bold text-sm border-[3px] transition-all ${
              isSpeaking
                ? 'bg-red-100 border-red-400 text-red-600 hover:bg-red-200'
                : 'bg-brand-blue/10 border-brand-blue text-brand-blue hover:bg-brand-blue/20'
            }`}
          >
            {isSpeaking ? (
              <><VolumeX className="w-4 h-4" /> Stop</>
            ) : (
              <><Volume2 className="w-4 h-4" /> Listen</>
            )}
          </button>
        </div>

        {/* Speech bubble tail/pointer */}
        <div className="absolute -bottom-3 right-8 w-6 h-6 bg-white border-b-[4px] border-r-[4px] border-slate-800 rotate-45 transform" />
      </motion.div>

      {/* Character */}
      <div className="flex-shrink-0 mb-2 cursor-pointer" onClick={toggleSpeak}>
        <ComicCharacter isSpeaking={isSpeaking} />
      </div>
    </motion.div>
  );
}
