import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  ZoomIn, 
  ZoomOut, 
  RotateCw, 
  Maximize, 
  Download, 
  ChevronLeft, 
  ChevronRight, 
  Info, 
  Sparkles,
  Camera,
  Layers,
  FileText,
  Calendar,
  Check,
  Minimize2
} from 'lucide-react';

export default function LightboxModal({
  image,
  onClose,
  onNext,
  onPrev,
  hasNext,
  hasPrev,
  renderMode,
  setRenderMode
}) {
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [showInfo, setShowInfo] = useState(false);
  const [actualPixelsMode, setActualPixelsMode] = useState(false);

  const containerRef = useRef(null);

  // Reset viewport state whenever image changes
  useEffect(() => {
    setZoom(1);
    setRotation(0);
    setPosition({ x: 0, y: 0 });
    setActualPixelsMode(false);
  }, [image?.id]);

  // Keyboard navigation & zoom
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && hasNext) onNext();
      if (e.key === 'ArrowLeft' && hasPrev) onPrev();
      if (e.key === '+' || e.key === '=') handleZoomIn();
      if (e.key === '-' || e.key === '_') handleZoomOut();
      if (e.key === '0') handleResetZoom();
      if (e.key === 'i' || e.key === 'I') setShowInfo(prev => !prev);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasNext, hasPrev, onClose, onNext, onPrev]);

  if (!image) return null;

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 0.5, 4));
    setActualPixelsMode(false);
  };

  const handleZoomOut = () => {
    setZoom(prev => {
      const next = Math.max(prev - 0.5, 0.5);
      if (next === 1) setPosition({ x: 0, y: 0 });
      return next;
    });
    setActualPixelsMode(false);
  };

  const handleResetZoom = () => {
    setZoom(1);
    setPosition({ x: 0, y: 0 });
    setActualPixelsMode(false);
  };

  const handleToggleActualPixels = () => {
    if (actualPixelsMode) {
      handleResetZoom();
    } else {
      setZoom(2.5); // 100% true native pixels preview
      setPosition({ x: 0, y: 0 });
      setActualPixelsMode(true);
    }
  };

  const handleRotate = () => {
    setRotation(prev => (prev + 90) % 360);
  };

  // Mouse pan / drag handlers
  const handleMouseDown = (e) => {
    if (zoom > 1) {
      e.preventDefault();
      setIsDragging(true);
      setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging && zoom > 1) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e) => {
    e.preventDefault();
    if (e.deltaY < 0) {
      handleZoomIn();
    } else {
      handleZoomOut();
    }
  };

  const handleDownloadOriginal = () => {
    const link = document.createElement('a');
    link.href = image.url;
    link.download = `${image.title || 'lossless-photo'}.${(image.format || 'jpg').toLowerCase()}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-2xl select-none"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      {/* Top Floating Control Bar */}
      <div className="absolute top-0 left-0 right-0 h-18 px-6 flex items-center justify-between z-30 bg-gradient-to-b from-black/80 via-black/40 to-transparent">
        
        {/* Title and Dimensions Badge */}
        <div className="flex items-center gap-3">
          <div className="flex flex-col">
            <span className="text-sm font-bold text-white tracking-wide truncate max-w-xs sm:max-w-md">
              {image.title}
            </span>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="text-cyan-400 font-semibold">{image.resolution}</span>
              <span>•</span>
              <span>{image.size}</span>
              <span>•</span>
              <span className="font-mono">{image.format}</span>
            </div>
          </div>
        </div>

        {/* Toolbar Buttons */}
        <div className="flex items-center gap-2">
          
          {/* 1:1 Pixel Precision Mode */}
          <button
            onClick={handleToggleActualPixels}
            title="100% 1:1 Actual Pixels View (Inspect raw quality)"
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
              actualPixelsMode
                ? 'bg-cyan-500 text-black border-cyan-400 shadow-lg shadow-cyan-500/30'
                : 'bg-white/10 hover:bg-white/20 text-slate-200 border-white/10'
            }`}
          >
            1:1 Pixels
          </button>

          {/* Zoom Controls */}
          <div className="flex items-center bg-white/10 rounded-xl p-1 border border-white/10">
            <button
              onClick={handleZoomOut}
              title="Zoom Out (-)"
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-all"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="px-2 text-xs font-mono font-medium text-slate-200 min-w-[48px] text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={handleZoomIn}
              title="Zoom In (+)"
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-all"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>

          {/* Rotate Button */}
          <button
            onClick={handleRotate}
            title="Rotate 90°"
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white border border-white/10 transition-all"
          >
            <RotateCw className="w-4 h-4" />
          </button>

          {/* Info Toggle */}
          <button
            onClick={() => setShowInfo(prev => !prev)}
            title="View Metadata Details (I)"
            className={`p-2 rounded-xl border transition-all ${
              showInfo
                ? 'bg-indigo-600 text-white border-indigo-400'
                : 'bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white border-white/10'
            }`}
          >
            <Info className="w-4 h-4" />
          </button>

          {/* Download Original Full Quality */}
          <button
            onClick={handleDownloadOriginal}
            title="Download Lossless Original"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white text-xs font-semibold shadow-lg shadow-emerald-600/30 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Download</span>
          </button>

          {/* Close Lightbox */}
          <button
            onClick={onClose}
            title="Close Lightbox (Esc)"
            className="p-2 rounded-xl bg-white/10 hover:bg-red-500 text-slate-200 hover:text-white border border-white/10 transition-all ml-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Previous / Next Arrow Controls */}
      {hasPrev && (
        <button
          onClick={onPrev}
          title="Previous Photo (Left Arrow)"
          className="absolute left-6 top-1/2 -translate-y-1/2 z-30 p-3 rounded-2xl bg-black/60 hover:bg-black/90 text-white border border-white/15 backdrop-blur-md transition-all hover:scale-110 active:scale-95 shadow-xl"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
      )}

      {hasNext && (
        <button
          onClick={onNext}
          title="Next Photo (Right Arrow)"
          className="absolute right-6 top-1/2 -translate-y-1/2 z-30 p-3 rounded-2xl bg-black/60 hover:bg-black/90 text-white border border-white/15 backdrop-blur-md transition-all hover:scale-110 active:scale-95 shadow-xl"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      )}

      {/* Central Viewport Canvas */}
      <div 
        ref={containerRef}
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        className={`w-full h-full flex items-center justify-center overflow-hidden p-4 sm:p-12 ${
          zoom > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-default'
        }`}
      >
        <img
          src={image.url}
          alt={image.title}
          draggable={false}
          className={`max-w-full max-h-full object-contain transition-transform duration-100 ${
            renderMode === 'crisp' ? 'render-crisp' : 'render-smooth'
          }`}
          style={{
            transform: `translate(${position.x}px, ${position.y}px) scale(${zoom}) rotate(${rotation}deg)`,
            transformOrigin: 'center center',
            imageRendering: renderMode === 'crisp' ? 'crisp-edges' : 'auto',
          }}
        />
      </div>

      {/* Metadata Drawer (Collapsible Right Side) */}
      {showInfo && (
        <div className="absolute top-20 right-6 z-30 w-80 bg-[#0d121c]/95 backdrop-blur-xl border border-white/15 rounded-3xl p-6 shadow-2xl animate-in slide-in-from-right duration-200">
          <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Camera className="w-4 h-4 text-indigo-400" />
              Photo Specifications
            </h4>
            <button
              onClick={() => setShowInfo(false)}
              className="text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3.5 text-xs">
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-semibold">Title</span>
              <span className="text-slate-200 font-medium">{image.title}</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">Resolution</span>
                <span className="text-cyan-400 font-semibold">{image.resolution}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">File Size</span>
                <span className="text-slate-200 font-medium">{image.size}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">Aspect Ratio</span>
                <span className="text-slate-200 font-medium">{image.aspectRatio}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">Format</span>
                <span className="text-slate-200 font-medium">{image.format}</span>
              </div>
            </div>

            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-semibold">Camera Profile</span>
              <span className="text-slate-300 font-medium">{image.camera || 'Standard RGB Profile'}</span>
            </div>

            {image.tags && image.tags.length > 0 && (
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-semibold mb-1.5">Tags</span>
                <div className="flex flex-wrap gap-1">
                  {image.tags.map((tag, i) => (
                    <span key={i} className="px-2 py-0.5 rounded-md bg-white/5 text-slate-300 border border-white/5 text-[10px]">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Bottom Floating Hint Bar */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 px-4 py-2 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[11px] text-slate-400 flex items-center gap-3">
        <span><kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white font-mono">Drag</kbd> to Pan</span>
        <span>•</span>
        <span><kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white font-mono">Scroll</kbd> to Zoom</span>
        <span>•</span>
        <span><kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white font-mono">← / →</kbd> Navigate</span>
      </div>

    </div>
  );
}
