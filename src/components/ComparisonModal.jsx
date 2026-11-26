import React, { useState } from 'react';
import { X, ZoomIn, ZoomOut, RotateCw, SplitSquareVertical, Sparkles } from 'lucide-react';

export default function ComparisonModal({
  images,
  onClose,
  renderMode
}) {
  const [zoom, setZoom] = useState(1);
  const [splitPosition, setSplitPosition] = useState(50); // percentage

  if (!images || images.length < 2) return null;

  const [imgA, imgB] = images;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-2xl p-4 sm:p-6 select-none">
      
      {/* Top Header */}
      <div className="absolute top-0 left-0 right-0 h-16 px-6 flex items-center justify-between z-30 bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-purple-600/20 text-purple-300 border border-purple-500/30">
            <SplitSquareVertical className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Side-by-Side Quality Comparison</h3>
            <p className="text-xs text-slate-400">Comparing pixel sharpness, lighting & detail</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white/10 rounded-xl p-1 border border-white/10">
            <button
              onClick={() => setZoom(prev => Math.max(prev - 0.25, 0.75))}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="px-2 text-xs font-mono font-medium text-slate-200 min-w-[48px] text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={() => setZoom(prev => Math.min(prev + 0.25, 3))}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white border border-white/10 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Split Comparison Canvas */}
      <div className="w-full h-[85vh] mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Photo A */}
        <div className="relative rounded-2xl overflow-hidden bg-[#0a0e17] border border-white/10 flex flex-col">
          <div className="absolute top-4 left-4 z-20 px-3 py-1.5 rounded-xl bg-black/70 backdrop-blur-md border border-white/10 text-xs font-semibold text-indigo-300">
            Image A: {imgA.title} • {imgA.resolution}
          </div>
          <div className="flex-1 overflow-hidden flex items-center justify-center p-4">
            <img
              src={imgA.url}
              alt={imgA.title}
              className={`max-w-full max-h-full object-contain ${
                renderMode === 'crisp' ? 'render-crisp' : 'render-smooth'
              }`}
              style={{
                transform: `scale(${zoom})`,
                transition: 'transform 0.1s ease',
              }}
            />
          </div>
          <div className="p-3 bg-black/40 border-t border-white/5 flex items-center justify-between text-xs text-slate-400">
            <span>{imgA.camera || 'Lossless View'}</span>
            <span className="font-mono text-cyan-400">{imgA.size}</span>
          </div>
        </div>

        {/* Photo B */}
        <div className="relative rounded-2xl overflow-hidden bg-[#0a0e17] border border-white/10 flex flex-col">
          <div className="absolute top-4 left-4 z-20 px-3 py-1.5 rounded-xl bg-black/70 backdrop-blur-md border border-white/10 text-xs font-semibold text-purple-300">
            Image B: {imgB.title} • {imgB.resolution}
          </div>
          <div className="flex-1 overflow-hidden flex items-center justify-center p-4">
            <img
              src={imgB.url}
              alt={imgB.title}
              className={`max-w-full max-h-full object-contain ${
                renderMode === 'crisp' ? 'render-crisp' : 'render-smooth'
              }`}
              style={{
                transform: `scale(${zoom})`,
                transition: 'transform 0.1s ease',
              }}
            />
          </div>
          <div className="p-3 bg-black/40 border-t border-white/5 flex items-center justify-between text-xs text-slate-400">
            <span>{imgB.camera || 'Lossless View'}</span>
            <span className="font-mono text-cyan-400">{imgB.size}</span>
          </div>
        </div>

      </div>

    </div>
  );
}
