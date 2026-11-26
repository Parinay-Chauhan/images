import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  ZoomIn, 
  ZoomOut, 
  RotateCw, 
  Download, 
  ChevronLeft, 
  ChevronRight, 
  Info, 
  Camera,
  Maximize2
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

  // Touch tracking for mobile swipe & pan
  const touchStartRef = useRef({ x: 0, y: 0 });
  const lastTapRef = useRef(0);
  const containerRef = useRef(null);

  // Reset viewport state on photo change
  useEffect(() => {
    setZoom(1);
    setRotation(0);
    setPosition({ x: 0, y: 0 });
    setActualPixelsMode(false);
    setShowInfo(false);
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
      const next = Math.max(prev - 0.5, 0.75);
      if (next <= 1) setPosition({ x: 0, y: 0 });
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
      setZoom(2.2);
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

  // Mobile Touch Gestures (Swipe to navigate, drag to pan, double tap to zoom)
  const handleTouchStart = (e) => {
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      touchStartRef.current = { x: touch.clientX, y: touch.clientY };

      // Double-tap to zoom
      const now = Date.now();
      if (now - lastTapRef.current < 300) {
        if (zoom > 1) {
          handleResetZoom();
        } else {
          setZoom(2);
        }
      }
      lastTapRef.current = now;

      if (zoom > 1) {
        setIsDragging(true);
        setDragStart({ x: touch.clientX - position.x, y: touch.clientY - position.y });
      }
    }
  };

  const handleTouchMove = (e) => {
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      if (isDragging && zoom > 1) {
        setPosition({
          x: touch.clientX - dragStart.x,
          y: touch.clientY - dragStart.y,
        });
      }
    }
  };

  const handleTouchEnd = (e) => {
    if (isDragging) {
      setIsDragging(false);
    }
    // Handle mobile horizontal swipe when not zoomed
    if (zoom === 1 && e.changedTouches.length === 1) {
      const deltaX = e.changedTouches[0].clientX - touchStartRef.current.x;
      const deltaY = e.changedTouches[0].clientY - touchStartRef.current.y;
      if (Math.abs(deltaX) > 60 && Math.abs(deltaY) < 50) {
        if (deltaX < 0 && hasNext) {
          onNext();
        } else if (deltaX > 0 && hasPrev) {
          onPrev();
        }
      }
    }
  };

  const handleDownloadOriginal = () => {
    const link = document.createElement('a');
    link.href = image.url;
    link.download = `${image.title || 'high-res-photo'}.${(image.format || 'jpg').toLowerCase()}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex flex-col justify-between bg-black/95 backdrop-blur-2xl select-none overflow-hidden touch-none"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      {/* Top Floating Control Bar - Fully Mobile-Responsive */}
      <div className="w-full px-3 sm:px-6 py-3 z-30 bg-gradient-to-b from-black/90 via-black/60 to-transparent flex items-center justify-between gap-2">
        
        {/* Title and Metadata - Responsive Truncation */}
        <div className="flex-1 min-w-0 pr-2">
          <h3 className="text-xs sm:text-sm font-bold text-white tracking-wide truncate">
            {image.title}
          </h3>
          <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-slate-400 mt-0.5 truncate">
            <span className="text-cyan-400 font-semibold">{image.resolution}</span>
            <span>•</span>
            <span>{image.size}</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline font-mono">{image.format}</span>
          </div>
        </div>

        {/* Action Buttons Toolbar */}
        <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
          
          {/* 1:1 Pixel Mode (Hidden on very small phones, visible on sm+) */}
          <button
            onClick={handleToggleActualPixels}
            title="100% 1:1 Actual Pixels Preview"
            className={`hidden md:block px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
              actualPixelsMode
                ? 'bg-cyan-500 text-black border-cyan-400 shadow-md shadow-cyan-500/30'
                : 'bg-white/10 hover:bg-white/20 text-slate-200 border-white/10'
            }`}
          >
            1:1 Pixels
          </button>

          {/* Desktop Zoom Slider Group */}
          <div className="hidden sm:flex items-center bg-white/10 rounded-xl p-0.5 sm:p-1 border border-white/10">
            <button
              onClick={handleZoomOut}
              title="Zoom Out (-)"
              className="p-1 sm:p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-all"
            >
              <ZoomOut className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
            <span className="px-1.5 text-[11px] sm:text-xs font-mono font-medium text-slate-200 min-w-[40px] text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={handleZoomIn}
              title="Zoom In (+)"
              className="p-1 sm:p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-all"
            >
              <ZoomIn className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>

          {/* Rotate Button */}
          <button
            onClick={handleRotate}
            title="Rotate 90°"
            className="p-2 sm:p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white border border-white/10 transition-all"
          >
            <RotateCw className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>

          {/* Info Toggle */}
          <button
            onClick={() => setShowInfo(prev => !prev)}
            title="Photo Info"
            className={`p-2 sm:p-2.5 rounded-xl border transition-all ${
              showInfo
                ? 'bg-indigo-600 text-white border-indigo-400'
                : 'bg-white/10 hover:bg-white/20 text-slate-200 hover:text-white border-white/10'
            }`}
          >
            <Info className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>

          {/* Download Button */}
          <button
            onClick={handleDownloadOriginal}
            title="Download Original Master"
            className="flex items-center gap-1 p-2 sm:px-3 sm:py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-md transition-all active:scale-95"
          >
            <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="hidden md:inline">Download</span>
          </button>

          {/* Close Button - Always prominent and easy to hit on mobile */}
          <button
            onClick={onClose}
            title="Close (Esc)"
            className="p-2 sm:p-2.5 rounded-xl bg-white/15 hover:bg-red-500 text-white border border-white/10 transition-all active:scale-90 ml-0.5"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>

      {/* Previous / Next Arrow Controls */}
      {hasPrev && (
        <button
          onClick={onPrev}
          title="Previous Photo"
          className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-30 p-2 sm:p-3 rounded-full sm:rounded-2xl bg-black/60 hover:bg-black/90 text-white border border-white/15 backdrop-blur-md transition-all active:scale-90 shadow-xl"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      )}

      {hasNext && (
        <button
          onClick={onNext}
          title="Next Photo"
          className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-30 p-2 sm:p-3 rounded-full sm:rounded-2xl bg-black/60 hover:bg-black/90 text-white border border-white/15 backdrop-blur-md transition-all active:scale-90 shadow-xl"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      )}

      {/* Central Viewport Canvas with Touch Gestures */}
      <div 
        ref={containerRef}
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className={`flex-1 w-full h-full flex items-center justify-center overflow-hidden p-2 sm:p-8 ${
          zoom > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-default'
        }`}
      >
        <img
          src={image.url}
          alt={image.title}
          draggable={false}
          className="max-w-full max-h-full object-contain transition-transform duration-100 ease-out"
          style={{
            transform: `translate(${position.x}px, ${position.y}px) scale(${zoom}) rotate(${rotation}deg)`,
            transformOrigin: 'center center',
            imageRendering: 'crisp-edges',
          }}
        />
      </div>

      {/* Mobile Floating Zoom Dock (Shown at bottom on mobile) */}
      <div className="sm:hidden w-full pb-3 pt-1 px-4 z-30 flex items-center justify-center gap-3 bg-gradient-to-t from-black/90 to-transparent">
        <div className="flex items-center bg-white/15 rounded-full px-2 py-1 border border-white/10 backdrop-blur-md">
          <button
            onClick={handleZoomOut}
            className="p-1.5 text-slate-200 active:scale-90"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="px-2 text-xs font-mono font-medium text-white min-w-[44px] text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={handleZoomIn}
            className="p-1.5 text-slate-200 active:scale-90"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
        </div>

        {zoom > 1 && (
          <button
            onClick={handleResetZoom}
            className="px-3 py-1.5 rounded-full bg-white/20 text-white text-xs font-medium backdrop-blur-md"
          >
            Reset
          </button>
        )}
      </div>

      {/* Metadata Drawer (Collapsible) */}
      {showInfo && (
        <div className="absolute top-16 right-3 sm:right-6 z-40 w-[90vw] max-w-xs bg-[#0d121c]/95 backdrop-blur-2xl border border-white/15 rounded-2xl p-5 shadow-2xl animate-in fade-in duration-150">
          <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
            <h4 className="text-xs font-bold text-white flex items-center gap-2">
              <Camera className="w-3.5 h-3.5 text-indigo-400" />
              Specifications
            </h4>
            <button
              onClick={() => setShowInfo(false)}
              className="p-1 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <span className="text-slate-400 block text-[10px] uppercase font-semibold">Title</span>
              <span className="text-slate-200 font-medium">{image.title}</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">Resolution</span>
                <span className="text-cyan-400 font-semibold">{image.resolution}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">File Size</span>
                <span className="text-slate-200 font-medium">{image.size}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">Aspect Ratio</span>
                <span className="text-slate-200 font-medium">{image.aspectRatio}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">Category</span>
                <span className="text-slate-200 font-medium">{image.category}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Keyboard Hints (Hidden on mobile) */}
      <div className="hidden sm:flex absolute bottom-4 left-1/2 -translate-x-1/2 z-20 px-4 py-2 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[11px] text-slate-400 items-center gap-3">
        <span><kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white font-mono">Drag</kbd> to Pan</span>
        <span>•</span>
        <span><kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white font-mono">Scroll</kbd> to Zoom</span>
        <span>•</span>
        <span><kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white font-mono">← / →</kbd> Navigate</span>
      </div>

    </div>
  );
}
