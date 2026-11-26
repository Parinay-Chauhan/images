import React from 'react';
import { 
  Image as ImageIcon, 
  Upload, 
  LayoutGrid, 
  Columns3, 
  Columns2, 
  Columns4, 
  Search, 
  SlidersHorizontal, 
  Sparkles, 
  SplitSquareVertical, 
  Maximize2,
  CheckCircle2,
  RefreshCw,
  Eye
} from 'lucide-react';

export default function Navbar({
  stats,
  layoutMode,
  setLayoutMode,
  searchQuery,
  setSearchQuery,
  activeCategory,
  setActiveCategory,
  categories,
  onOpenUpload,
  selectedForCompare,
  onOpenCompare,
  renderMode,
  setRenderMode,
  onResetSamples,
  isUploadedMode
}) {
  return (
    <header className="sticky top-0 z-30 w-full glass-panel border-b border-white/10 backdrop-blur-xl">
      {/* Top Banner / Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Logo & Branding */}
          <div className="flex items-center gap-3.5">
            <div className="relative group">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 p-[1.5px] shadow-lg shadow-indigo-500/25 group-hover:shadow-indigo-500/40 transition-all duration-300">
                <div className="w-full h-full bg-[#07090e] rounded-2xl flex items-center justify-center">
                  <ImageIcon className="w-5 h-5 text-indigo-400 group-hover:scale-110 transition-transform duration-300" />
                </div>
              </div>
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
                  Ultra<span className="bg-gradient-to-r from-indigo-400 to-cyan-300 bg-clip-text text-transparent">Frame</span>
                </h1>
                <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/20 tracking-wider">
                  Lossless UI
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium hidden sm:block">
                Preserving 100% Native Resolution & Dynamic Dynamic Range
              </p>
            </div>
          </div>

          {/* Search & Filter Bar */}
          <div className="flex-1 max-w-md hidden md:block">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search photos by title, camera, tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#0f1422] border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2.5">
            {/* Compare Button */}
            {selectedForCompare.length > 0 && (
              <button
                onClick={onOpenCompare}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-purple-600/20 text-purple-300 border border-purple-500/30 hover:bg-purple-600/30 text-xs font-semibold transition-all animate-pulse"
              >
                <SplitSquareVertical className="w-4 h-4" />
                <span>Compare ({selectedForCompare.length}/2)</span>
              </button>
            )}

            {/* Quality Preset Toggle */}
            <button
              onClick={() => setRenderMode(prev => prev === 'crisp' ? 'smooth' : 'crisp')}
              title={`Toggle rendering engine (Current: ${renderMode === 'crisp' ? 'Crisp Pixel Precision' : 'Smooth Dynamic'})`}
              className={`hidden lg:flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
                renderMode === 'crisp' 
                  ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30' 
                  : 'bg-white/5 text-slate-300 border-white/10 hover:bg-white/10'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>{renderMode === 'crisp' ? 'Crisp Pixels' : 'Smooth Anti-aliased'}</span>
            </button>

            {/* Upload Button */}
            <button
              onClick={onOpenUpload}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white text-xs font-semibold shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <Upload className="w-4 h-4" />
              <span className="font-semibold">Add Photos</span>
            </button>
          </div>
        </div>

        {/* Sub Header / Filter Badges & Layout Controls */}
        <div className="py-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/5">
          {/* Categories Pill Navigation */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                  activeCategory === cat
                    ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/30 font-semibold'
                    : 'bg-white/5 text-slate-400 hover:text-slate-200 hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Layout Mode Selectors */}
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-[11px] text-slate-400 font-medium hidden sm:inline-block mr-1">
              {stats.totalCount} {stats.totalCount === 1 ? 'Image' : 'Images'} • {stats.totalSize}
            </span>

            <div className="flex items-center bg-[#0d121c] p-1 rounded-xl border border-white/10">
              <button
                onClick={() => setLayoutMode('masonry')}
                title="Masonry View (Original Aspect Ratios)"
                className={`p-1.5 rounded-lg text-xs transition-all ${
                  layoutMode === 'masonry'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>

              <button
                onClick={() => setLayoutMode('grid-3')}
                title="3-Column Balanced Grid"
                className={`p-1.5 rounded-lg text-xs transition-all ${
                  layoutMode === 'grid-3'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`}
              >
                <Columns3 className="w-4 h-4" />
              </button>

              <button
                onClick={() => setLayoutMode('grid-2')}
                title="Large 2-Column Detail View"
                className={`p-1.5 rounded-lg text-xs transition-all ${
                  layoutMode === 'grid-2'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`}
              >
                <Columns2 className="w-4 h-4" />
              </button>

              <button
                onClick={() => setLayoutMode('grid-4')}
                title="Dense 4-Column Overview"
                className={`p-1.5 rounded-lg text-xs transition-all ${
                  layoutMode === 'grid-4'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`}
              >
                <Columns4 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
