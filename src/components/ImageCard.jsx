import React, { useState } from 'react';
import { 
  Maximize2, 
  Download, 
  SplitSquareVertical, 
  Info, 
  Check, 
  Sparkles,
  Camera,
  Layers
} from 'lucide-react';

export default function ImageCard({
  image,
  onOpenLightbox,
  isSelectedForCompare,
  onToggleCompare,
  renderMode,
  layoutMode
}) {
  const [isLoaded, setIsLoaded] = useState(false);

  const handleDownload = (e) => {
    e.stopPropagation();
    const link = document.createElement('a');
    link.href = image.url;
    link.download = `${image.title || 'high-res-photo'}.${(image.format || 'jpg').toLowerCase()}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      onClick={() => onOpenLightbox(image)}
      className={`group relative rounded-2xl overflow-hidden glass-card cursor-pointer transform transition-all duration-300 hover:-translate-y-1 ${
        isSelectedForCompare ? 'ring-2 ring-purple-500 shadow-lg shadow-purple-500/20' : ''
      }`}
    >
      {/* Aspect Ratio Container */}
      <div 
        className={`relative w-full overflow-hidden bg-[#0a0e17] ${
          layoutMode === 'masonry' 
            ? 'h-auto' 
            : 'aspect-[4/3] sm:aspect-[3/2]'
        }`}
      >
        {/* Placeholder skeleton while loading */}
        {!isLoaded && (
          <div className="absolute inset-0 bg-[#0e1422] animate-pulse flex items-center justify-center">
            <span className="text-[11px] text-slate-600 font-medium">Rendering lossless buffer...</span>
          </div>
        )}

        {/* Native Image with 100% Quality */}
        <img
          src={image.url}
          alt={image.title}
          loading="lazy"
          onLoad={() => setIsLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-[1.03] ${
            renderMode === 'crisp' ? 'render-crisp' : 'render-smooth'
          } ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
          style={{
            // Maintain crisp high quality
            imageRendering: renderMode === 'crisp' ? 'crisp-edges' : 'auto',
          }}
        />

        {/* Gradient Top & Bottom Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

        {/* Top Floating Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-10">
          <div className="flex items-center gap-1.5 pointer-events-auto">
            <span className="px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-md text-[11px] font-semibold text-white/90 border border-white/10 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-cyan-400" />
              {image.resolution}
            </span>
            <span className="px-2 py-1 rounded-lg bg-black/60 backdrop-blur-md text-[10px] font-mono font-medium text-slate-300 border border-white/10">
              {image.format}
            </span>
          </div>

          {/* Quick Select for Compare */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleCompare(image);
            }}
            title={isSelectedForCompare ? "Deselect from Compare" : "Compare with another photo"}
            className={`pointer-events-auto p-1.5 rounded-lg backdrop-blur-md border transition-all ${
              isSelectedForCompare
                ? 'bg-purple-600 text-white border-purple-400'
                : 'bg-black/50 text-slate-300 border-white/10 hover:bg-black/80 hover:text-white'
            }`}
          >
            {isSelectedForCompare ? (
              <Check className="w-3.5 h-3.5" />
            ) : (
              <SplitSquareVertical className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {/* Bottom Details (Visible on hover) */}
        <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 z-10">
          <div className="flex items-end justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-bold text-white truncate drop-shadow-md">
                {image.title}
              </h3>
              <p className="text-[11px] text-slate-300 flex items-center gap-1.5 mt-0.5 truncate drop-shadow">
                <Camera className="w-3 h-3 text-slate-400 flex-shrink-0" />
                <span className="truncate">{image.camera || image.aspectRatio}</span>
                <span>•</span>
                <span>{image.size}</span>
              </p>
            </div>

            {/* Quick Action Icons */}
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <button
                onClick={handleDownload}
                title="Download Original Quality"
                className="p-2 rounded-xl bg-white/20 hover:bg-white/30 text-white backdrop-blur-md transition-all hover:scale-105 active:scale-95"
              >
                <Download className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenLightbox(image);
                }}
                title="View 100% Zoom / Fullscreen"
                className="p-2 rounded-xl bg-indigo-600/80 hover:bg-indigo-600 text-white backdrop-blur-md transition-all hover:scale-105 active:scale-95 shadow-md shadow-indigo-600/30"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Caption Footer for default Grid mode */}
      {layoutMode !== 'masonry' && (
        <div className="p-3 bg-[#0d121c]/90 border-t border-white/5 flex items-center justify-between text-xs">
          <span className="text-slate-300 font-medium truncate">{image.title}</span>
          <span className="text-[10px] text-slate-500 font-mono ml-2 flex-shrink-0">{image.size}</span>
        </div>
      )}
    </div>
  );
}
