'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

// --- Types ---
type FoodType = 'burger' | 'pizza' | 'fries' | 'sandwich';
type GameMode = 'intro' | 'manual' | 'auto' | 'results';

interface Order {
  id: number;
  food: FoodType;
  timeLeft: number;
  completed: boolean;
  failed: boolean;
}

const FOOD_DATA: Record<FoodType, { emoji: string; name: string; color: string; steps: string[] }> = {
  burger: {
    emoji: '🍔', name: 'Burger', color: '#f59e0b',
    steps: ['🍞 Bun', '🥩 Patty', '🧀 Cheese', '🥬 Lettuce', '🍞 Top Bun'],
  },
  pizza: {
    emoji: '🍕', name: 'Pizza', color: '#ef4444',
    steps: ['🫓 Dough', '🍅 Sauce', '🧀 Cheese', '🫒 Toppings', '🔥 Bake'],
  },
  fries: {
    emoji: '🍟', name: 'Fries', color: '#facc15',
    steps: ['🥔 Potatoes', '🔪 Cut', '🛢️ Oil', '🔥 Fry', '🧂 Salt'],
  },
  sandwich: {
    emoji: '🥪', name: 'Sandwich', color: '#a16207',
    steps: ['🍞 Bread', '🥬 Lettuce', '🍖 Meat', '🧀 Cheese', '🍞 Top'],
  },
};

const FOOD_TYPES: FoodType[] = ['burger', 'pizza', 'fries', 'sandwich'];

export function RestaurantGame() {
  const [mode, setMode] = useState<GameMode>('intro');
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [ordersCompleted, setOrdersCompleted] = useState(0);
  const [ordersFailed, setOrdersFailed] = useState(0);
  const [autoProcessing, setAutoProcessing] = useState<string | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const orderSpawnRef = useRef<NodeJS.Timeout | null>(null);
  const gameActive = useRef(false);

  const GAME_DURATION = 30; // seconds

  // Cleanup
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (orderSpawnRef.current) clearInterval(orderSpawnRef.current);
      gameActive.current = false;
    };
  }, []);

  const spawnOrder = useCallback(() => {
    const food = FOOD_TYPES[Math.floor(Math.random() * FOOD_TYPES.length)];
    const newOrder: Order = {
      id: Date.now() + Math.random(),
      food,
      timeLeft: mode === 'auto' ? 8 : 12,
      completed: false,
      failed: false,
    };
    setOrders(prev => [...prev.slice(-7), newOrder]); // keep max 8 orders visible
  }, [mode]);

  const startGame = useCallback((gameMode: GameMode) => {
    setMode(gameMode);
    setOrders([]);
    setActiveOrder(null);
    setCurrentStep(0);
    setScore(0);
    setTimeElapsed(0);
    setOrdersCompleted(0);
    setOrdersFailed(0);
    setAutoProcessing(null);
    gameActive.current = true;

    // Timer
    timerRef.current = setInterval(() => {
      setTimeElapsed(prev => {
        if (prev >= GAME_DURATION - 1) {
          gameActive.current = false;
          if (timerRef.current) clearInterval(timerRef.current);
          if (orderSpawnRef.current) clearInterval(orderSpawnRef.current);
          setTimeout(() => setMode('results'), 500);
          return GAME_DURATION;
        }
        return prev + 1;
      });

      // Tick down order timers
      setOrders(prev => prev.map(o => {
        if (o.completed || o.failed) return o;
        const newTime = o.timeLeft - 1;
        if (newTime <= 0) {
          return { ...o, failed: true, timeLeft: 0 };
        }
        return { ...o, timeLeft: newTime };
      }));
    }, 1000);

    // Spawn orders
    const spawnRate = gameMode === 'auto' ? 2000 : 3000;
    spawnOrder();
    orderSpawnRef.current = setInterval(() => {
      if (gameActive.current) spawnOrder();
    }, spawnRate);
  }, [spawnOrder]);

  // Count failed orders
  useEffect(() => {
    const failed = orders.filter(o => o.failed && !o.completed).length;
    setOrdersFailed(failed);
  }, [orders]);

  // Auto mode processing
  useEffect(() => {
    if (mode !== 'auto' || !gameActive.current) return;

    const autoInterval = setInterval(() => {
      setOrders(prev => {
        const pending = prev.find(o => !o.completed && !o.failed);
        if (pending) {
          setAutoProcessing(pending.food);
          setTimeout(() => {
            setAutoProcessing(null);
            setOrdersCompleted(c => c + 1);
            setScore(s => s + 15);
          }, 800);
          return prev.map(o => o.id === pending.id ? { ...o, completed: true } : o);
        }
        return prev;
      });
    }, 1200);

    return () => clearInterval(autoInterval);
  }, [mode]);

  // Manual mode: pick an order
  const pickOrder = (order: Order) => {
    if (mode !== 'manual' || activeOrder || order.completed || order.failed) return;
    setActiveOrder(order);
    setCurrentStep(0);
  };

  // Manual mode: complete a step
  const completeStep = (stepIndex: number) => {
    if (!activeOrder || stepIndex !== currentStep) return;

    const food = FOOD_DATA[activeOrder.food];
    if (currentStep >= food.steps.length - 1) {
      // Order complete!
      setOrders(prev => prev.map(o => o.id === activeOrder.id ? { ...o, completed: true } : o));
      setOrdersCompleted(c => c + 1);
      setScore(s => s + 10 + activeOrder.timeLeft); // bonus for speed
      setActiveOrder(null);
      setCurrentStep(0);

      confetti({
        particleCount: 40,
        spread: 50,
        origin: { y: 0.7 },
        colors: ['#22c55e', '#facc15'],
      });
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  // --- INTRO SCREEN ---
  if (mode === 'intro') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-8 md:p-12 overflow-hidden relative"
      >
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-brand-orange/15 rounded-full blur-3xl pointer-events-none" />
        <div className="text-center mb-10 relative z-10">
          <span className="text-7xl block mb-4">🏪</span>
          <h2 className="text-4xl md:text-5xl font-black text-slate-800 mb-4">Run Your Restaurant!</h2>
          <p className="text-xl text-slate-600 font-medium max-w-2xl mx-auto leading-relaxed">
            Experience what it&apos;s like to run a busy kitchen. First try <strong className="text-red-500">cooking manually</strong>, 
            then let <strong className="text-brand-orange">RoboChef do it automatically</strong>. See the difference!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto relative z-10">
          <button
            onClick={() => startGame('manual')}
            className="group p-8 rounded-3xl border-4 border-red-300 bg-gradient-to-br from-red-50 to-orange-50 hover:border-red-500 hover:shadow-2xl transition-all hover:scale-[1.03]"
          >
            <span className="text-5xl block mb-4">👨‍🍳</span>
            <h3 className="text-2xl font-black text-slate-800 mb-2">Round 1: Manual Mode</h3>
            <p className="text-slate-600 font-medium">YOU are the chef! Tap each step to cook orders before time runs out.</p>
            <div className="mt-4 px-6 py-3 bg-red-500 text-white font-black rounded-2xl inline-block group-hover:bg-red-600 transition">
              Start Cooking! 🔥
            </div>
          </button>

          <button
            onClick={() => startGame('auto')}
            className="group p-8 rounded-3xl border-4 border-brand-blue/30 bg-gradient-to-br from-blue-50 to-cyan-50 hover:border-brand-blue hover:shadow-2xl transition-all hover:scale-[1.03]"
          >
            <span className="text-5xl block mb-4">🤖</span>
            <h3 className="text-2xl font-black text-slate-800 mb-2">Round 2: RoboChef Mode</h3>
            <p className="text-slate-600 font-medium">Watch RoboChef handle orders automatically. Compare the results!</p>
            <div className="mt-4 px-6 py-3 bg-brand-blue text-white font-black rounded-2xl inline-block group-hover:bg-blue-600 transition">
              Activate RoboChef! ⚡
            </div>
          </button>
        </div>
      </motion.div>
    );
  }

  // --- RESULTS SCREEN ---
  if (mode === 'results') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-panel p-8 md:p-12 text-center overflow-hidden relative"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-brand-yellow/10 via-transparent to-brand-green/10 pointer-events-none" />
        <span className="text-7xl block mb-4 relative z-10">🏆</span>
        <h2 className="text-4xl font-black text-slate-800 mb-8 relative z-10">Time&apos;s Up!</h2>

        <div className="grid grid-cols-3 gap-6 max-w-xl mx-auto mb-10 relative z-10">
          <div className="bg-brand-green/10 border-2 border-brand-green/30 p-6 rounded-2xl">
            <p className="text-4xl font-black text-brand-green">{ordersCompleted}</p>
            <p className="font-bold text-slate-600 text-sm mt-1">Completed ✅</p>
          </div>
          <div className="bg-red-100 border-2 border-red-300 p-6 rounded-2xl">
            <p className="text-4xl font-black text-red-500">{ordersFailed}</p>
            <p className="font-bold text-slate-600 text-sm mt-1">Failed ❌</p>
          </div>
          <div className="bg-brand-yellow/20 border-2 border-brand-yellow/50 p-6 rounded-2xl">
            <p className="text-4xl font-black text-brand-orange">{score}</p>
            <p className="font-bold text-slate-600 text-sm mt-1">Score ⭐</p>
          </div>
        </div>

        <div className="bg-slate-800 text-white rounded-2xl p-6 max-w-xl mx-auto mb-8 relative z-10">
          <p className="font-bold text-lg">
            {ordersCompleted > ordersFailed
              ? '🎉 Great job! But imagine if you had a RoboChef helping — no more failed orders!'
              : '😰 So many orders failed! This is exactly why restaurants need automated machines like RoboChef!'}
          </p>
        </div>

        <button
          onClick={() => setMode('intro')}
          className="bg-gradient-to-r from-brand-orange to-brand-yellow text-white font-black px-10 py-4 rounded-2xl text-xl hover:scale-105 transition-transform shadow-xl relative z-10"
        >
          Play Again! 🔄
        </button>
      </motion.div>
    );
  }

  // --- GAMEPLAY SCREEN (Manual & Auto) ---
  const pendingOrders = orders.filter(o => !o.completed && !o.failed);
  const completedCount = orders.filter(o => o.completed).length;
  const failedCount = orders.filter(o => o.failed).length;
  const progress = (timeElapsed / GAME_DURATION) * 100;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="glass-panel p-6 md:p-8 overflow-hidden relative"
    >
      {/* HUD */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{mode === 'manual' ? '👨‍🍳' : '🤖'}</span>
          <h3 className="text-2xl font-black text-slate-800">
            {mode === 'manual' ? 'Manual Mode' : 'RoboChef Mode'}
          </h3>
        </div>
        <div className="flex items-center gap-4">
          <span className="bg-brand-green/20 px-4 py-2 rounded-full font-black text-brand-green text-sm border border-brand-green/30">
            ✅ {completedCount}
          </span>
          <span className="bg-red-100 px-4 py-2 rounded-full font-black text-red-500 text-sm border border-red-300">
            ❌ {failedCount}
          </span>
          <span className="bg-brand-yellow/20 px-4 py-2 rounded-full font-black text-brand-orange text-sm border border-brand-yellow/50">
            ⭐ {score}
          </span>
        </div>
      </div>

      {/* Timer bar */}
      <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden mb-6">
        <motion.div
          className={`h-full rounded-full ${progress > 80 ? 'bg-red-500' : progress > 50 ? 'bg-brand-yellow' : 'bg-brand-green'}`}
          style={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
      <p className="text-center text-sm font-bold text-slate-400 mb-6 -mt-4">
        {GAME_DURATION - timeElapsed}s remaining
      </p>

      {/* Orders Queue */}
      <div className="mb-6">
        <p className="font-bold text-slate-500 text-sm mb-3 uppercase tracking-widest">Incoming Orders</p>
        <div className="flex gap-3 overflow-x-auto pb-2">
          <AnimatePresence>
            {orders.map(order => {
              const food = FOOD_DATA[order.food];
              const isActive = activeOrder?.id === order.id;
              return (
                <motion.button
                  key={order.id}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  onClick={() => pickOrder(order)}
                  disabled={order.completed || order.failed || mode === 'auto'}
                  className={`flex-shrink-0 w-24 h-28 rounded-2xl border-[3px] flex flex-col items-center justify-center gap-1 transition-all relative overflow-hidden ${
                    order.completed
                      ? 'bg-brand-green/20 border-brand-green/50 opacity-60'
                      : order.failed
                      ? 'bg-red-100 border-red-400 opacity-40'
                      : isActive
                      ? 'bg-white border-brand-blue shadow-xl scale-105'
                      : 'bg-white/80 border-slate-200 hover:border-brand-orange hover:shadow-lg cursor-pointer'
                  }`}
                >
                  {/* Timer bar inside card */}
                  {!order.completed && !order.failed && (
                    <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-slate-100">
                      <div
                        className={`h-full transition-all duration-1000 ${order.timeLeft < 4 ? 'bg-red-500 animate-pulse' : 'bg-brand-green'}`}
                        style={{ width: `${(order.timeLeft / 12) * 100}%` }}
                      />
                    </div>
                  )}
                  <span className="text-3xl">{food.emoji}</span>
                  <span className="font-bold text-xs text-slate-600">{food.name}</span>
                  {order.completed && <span className="absolute text-2xl">✅</span>}
                  {order.failed && <span className="absolute text-2xl">❌</span>}
                </motion.button>
              );
            })}
          </AnimatePresence>
          {pendingOrders.length === 0 && (
            <div className="flex-shrink-0 w-24 h-28 rounded-2xl border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-400 font-bold text-xs">
              Waiting...
            </div>
          )}
        </div>
      </div>

      {/* Cooking Station */}
      <div className="bg-slate-800 rounded-3xl p-6 md:p-8 relative overflow-hidden min-h-[180px]">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }} />

        {/* Auto mode visual */}
        {mode === 'auto' && (
          <div className="relative z-10 text-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
              className="text-6xl inline-block mb-4"
            >
              ⚙️
            </motion.div>
            <p className="text-white font-black text-xl mb-2">RoboChef is cooking automatically!</p>
            {autoProcessing && (
              <motion.p
                key={autoProcessing}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-brand-yellow font-bold text-lg"
              >
                Making {FOOD_DATA[autoProcessing as FoodType]?.emoji} {FOOD_DATA[autoProcessing as FoodType]?.name}...
              </motion.p>
            )}
          </div>
        )}

        {/* Manual mode: active order cooking */}
        {mode === 'manual' && !activeOrder && (
          <div className="relative z-10 text-center py-8">
            <p className="text-slate-400 font-bold text-xl">👆 Tap an order above to start cooking!</p>
          </div>
        )}

        {mode === 'manual' && activeOrder && (
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-4xl">{FOOD_DATA[activeOrder.food].emoji}</span>
              <div>
                <p className="text-white font-black text-xl">Making {FOOD_DATA[activeOrder.food].name}</p>
                <p className="text-slate-400 font-medium text-sm">Tap each step in order!</p>
              </div>
            </div>

            <div className="flex gap-3 flex-wrap">
              {FOOD_DATA[activeOrder.food].steps.map((step, i) => {
                const isDone = i < currentStep;
                const isCurrent = i === currentStep;
                return (
                  <motion.button
                    key={i}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => completeStep(i)}
                    disabled={!isCurrent}
                    className={`px-5 py-4 rounded-2xl font-black text-base border-[3px] transition-all ${
                      isDone
                        ? 'bg-brand-green/30 border-brand-green text-brand-green'
                        : isCurrent
                        ? 'bg-white text-slate-800 border-brand-yellow shadow-xl scale-105 animate-pulse cursor-pointer'
                        : 'bg-slate-700 text-slate-500 border-slate-600 cursor-not-allowed'
                    }`}
                  >
                    {isDone ? '✅' : ''} {step}
                  </motion.button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
