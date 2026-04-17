'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Eraser, Palette, Download, RotateCcw, Minus, Plus } from 'lucide-react';

const COLORS = [
  '#0f172a', '#ef4444', '#f97316', '#facc15', '#22c55e',
  '#3b82f6', '#8b5cf6', '#ec4899', '#ffffff',
];

const BRUSH_SIZES = [3, 6, 10, 16];

export function AutoDrawCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#0f172a');
  const [brushSize, setBrushSize] = useState(6);
  const [isEraser, setIsEraser] = useState(false);
  const lastPos = useRef<{ x: number; y: number } | null>(null);

  // Set up canvas on mount
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set actual pixel size
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    // White background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, rect.width, rect.height);

    // Draw dotted grid
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 0.5;
    for (let x = 0; x < rect.width; x += 30) {
      ctx.beginPath();
      ctx.setLineDash([2, 4]);
      ctx.moveTo(x, 0);
      ctx.lineTo(x, rect.height);
      ctx.stroke();
    }
    for (let y = 0; y < rect.height; y += 30) {
      ctx.beginPath();
      ctx.setLineDash([2, 4]);
      ctx.moveTo(0, y);
      ctx.lineTo(rect.width, y);
      ctx.stroke();
    }
    ctx.setLineDash([]);
  }, []);

  const getPos = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    if ('touches' in e) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
      };
    }
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const startDraw = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDrawing(true);
    lastPos.current = getPos(e);
  };

  const draw = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || !canvasRef.current) return;
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    const pos = getPos(e);
    const prev = lastPos.current || pos;

    ctx.beginPath();
    ctx.moveTo(prev.x, prev.y);
    ctx.lineTo(pos.x, pos.y);

    if (isEraser) {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = 'rgba(0,0,0,1)';
      ctx.lineWidth = brushSize * 3;
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = color;
      ctx.lineWidth = brushSize;
    }

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
    lastPos.current = pos;
  }, [isDrawing, color, brushSize, isEraser]);

  const endDraw = () => {
    setIsDrawing(false);
    lastPos.current = null;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, rect.width * 2, rect.height * 2);
  };

  const downloadCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'my-robochef-machine.png';
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel p-6 md:p-8 overflow-hidden relative"
    >
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <h3 className="text-2xl font-black text-slate-800 flex items-center gap-3">
          <span className="text-3xl">🎨</span> Design Your Machine!
        </h3>
        <div className="flex gap-2">
          <button
            onClick={clearCanvas}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-100 border-2 border-red-300 text-red-600 font-bold text-sm hover:bg-red-200 transition"
          >
            <RotateCcw className="w-4 h-4" /> Clear
          </button>
          <button
            onClick={downloadCanvas}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-green/20 border-2 border-brand-green text-brand-green font-bold text-sm hover:bg-brand-green/30 transition"
          >
            <Download className="w-4 h-4" /> Save
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-4 mb-4 flex-wrap bg-slate-50 rounded-2xl p-3 border border-slate-200">
        {/* Colors */}
        <div className="flex items-center gap-1.5">
          <Palette className="w-5 h-5 text-slate-400 mr-1" />
          {COLORS.map((c) => (
            <button
              key={c}
              onClick={() => { setColor(c); setIsEraser(false); }}
              className={`w-8 h-8 rounded-full border-[3px] transition-transform hover:scale-110 ${
                color === c && !isEraser
                  ? 'border-slate-800 scale-110 shadow-md'
                  : 'border-slate-300'
              }`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>

        <div className="w-px h-8 bg-slate-300" />

        {/* Brush Size */}
        <div className="flex items-center gap-2">
          <Minus className="w-4 h-4 text-slate-400" />
          {BRUSH_SIZES.map((s) => (
            <button
              key={s}
              onClick={() => setBrushSize(s)}
              className={`rounded-full border-2 transition-all ${
                brushSize === s
                  ? 'border-brand-blue bg-brand-blue/20'
                  : 'border-slate-300 bg-white'
              }`}
              style={{ width: s + 14, height: s + 14 }}
            >
              <div
                className="rounded-full bg-slate-800 mx-auto"
                style={{ width: s, height: s }}
              />
            </button>
          ))}
          <Plus className="w-4 h-4 text-slate-400" />
        </div>

        <div className="w-px h-8 bg-slate-300" />

        {/* Eraser */}
        <button
          onClick={() => setIsEraser(!isEraser)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm border-2 transition-all ${
            isEraser
              ? 'bg-brand-purple/20 border-brand-purple text-brand-purple'
              : 'bg-white border-slate-300 text-slate-600'
          }`}
        >
          <Eraser className="w-4 h-4" /> Eraser
        </button>
      </div>

      {/* Canvas */}
      <div className="rounded-2xl border-4 border-slate-800 overflow-hidden bg-white shadow-xl cursor-crosshair">
        <canvas
          ref={canvasRef}
          className="w-full touch-none"
          style={{ height: 420 }}
          onMouseDown={startDraw}
          onMouseMove={draw}
          onMouseUp={endDraw}
          onMouseLeave={endDraw}
          onTouchStart={startDraw}
          onTouchMove={draw}
          onTouchEnd={endDraw}
        />
      </div>

      <p className="text-center text-slate-500 font-medium mt-4 text-sm">
        Draw your RoboChef Machine invention above! Use colors, draw your machine's parts, and label them!
      </p>
    </motion.div>
  );
}
