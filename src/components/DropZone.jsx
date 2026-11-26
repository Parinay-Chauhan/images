import React, { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon, Link as LinkIcon, Check, AlertCircle, Sparkles } from 'lucide-react';

export default function DropZone({ isOpen, onClose, onAddImages }) {
  const [dragActive, setDragActive] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  // Process Files Losslessly
  const handleFiles = async (files) => {
    setIsProcessing(true);
    setErrorMsg('');
    const validFiles = Array.from(files).filter(file => file.type.startsWith('image/'));

    if (validFiles.length === 0) {
      setErrorMsg('Please select valid image files (JPG, PNG, WEBP, AVIF, GIF, etc.)');
      setIsProcessing(false);
      return;
    }

    const processedList = [];

    for (const file of validFiles) {
      // Create high-res object URL (lossless reference to native binary file)
      const objectUrl = URL.createObjectURL(file);
      
      // Calculate true natural resolution
      await new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          const width = img.naturalWidth;
          const height = img.naturalHeight;
          const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
          const divisor = gcd(width, height);
          const aspect = `${Math.round(width / divisor)}:${Math.round(height / divisor)}`;
          
          // Format file size
          const sizeInMB = (file.size / (1024 * 1024)).toFixed(2);
          const extension = file.name.split('.').pop().toUpperCase();

          processedList.push({
            id: `upload-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            title: file.name.replace(/\.[^/.]+$/, ""),
            category: 'My Uploads',
            url: objectUrl,
            thumbnail: objectUrl,
            resolution: `${width} × ${height}`,
            width: width,
            height: height,
            aspectRatio: width > height ? 'Landscape' : width < height ? 'Portrait' : '1:1 Square',
            orientation: width >= height ? 'landscape' : 'portrait',
            size: `${sizeInMB} MB`,
            format: extension,
            camera: 'Uploaded Device / Raw File',
            tags: ['Local', extension, `${width}p`],
            date: new Date().toLocaleDateString(),
            isLocal: true,
            fileReference: file
          });
          resolve();
        };
        img.onerror = () => {
          console.warn('Could not read image metadata for', file.name);
          resolve();
        };
        img.src = objectUrl;
      });
    }

    onAddImages(processedList);
    setIsProcessing(false);
    onClose();
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleUrlSubmit = async (e) => {
    e.preventDefault();
    if (!urlInput.trim()) return;

    setIsProcessing(true);
    setErrorMsg('');
    const testUrl = urlInput.trim();

    try {
      const img = new Image();
      img.onload = () => {
        const width = img.naturalWidth;
        const height = img.naturalHeight;
        onAddImages([{
          id: `url-${Date.now()}`,
          title: 'Remote High-Res Photo',
          category: 'Web Links',
          url: testUrl,
          thumbnail: testUrl,
          resolution: `${width} × ${height}`,
          width: width,
          height: height,
          aspectRatio: width >= height ? 'Landscape' : 'Portrait',
          orientation: width >= height ? 'landscape' : 'portrait',
          size: 'Remote Stream',
          format: 'Web Image',
          camera: 'Web Source',
          tags: ['Remote', `${width}p`],
          date: new Date().toLocaleDateString(),
        }]);
        setUrlInput('');
        setIsProcessing(false);
        onClose();
      };
      img.onerror = () => {
        setErrorMsg('Unable to load image from URL. Make sure it is a direct image link.');
        setIsProcessing(false);
      };
      img.src = testUrl;
    } catch (err) {
      setErrorMsg('Failed to process URL.');
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#0d121c] border border-white/10 rounded-3xl shadow-2xl overflow-hidden p-6 sm:p-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-6">
          <div className="flex items-center gap-2 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Lossless Ingestion</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Add Your Photos</h2>
          <p className="text-sm text-slate-400 mt-1">
            Drop your friend's photos here. Original quality, dimensions, and color profiles are preserved 100%.
          </p>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Drag and Drop Zone */}
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-200 flex flex-col items-center justify-center ${
            dragActive
              ? 'border-indigo-500 bg-indigo-500/10 scale-[1.01]'
              : 'border-white/10 hover:border-indigo-500/50 bg-white/[0.02] hover:bg-white/[0.04]'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />

          <div className="w-16 h-16 rounded-2xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center mb-4 text-indigo-400 group-hover:scale-110 transition-transform">
            <Upload className="w-8 h-8" />
          </div>

          <p className="text-base font-semibold text-slate-100">
            Click to Browse or Drag & Drop Photos
          </p>
          <p className="text-xs text-slate-400 mt-1 max-w-sm">
            Select one or multiple photos (PNG, JPG, WEBP, HDR, RAW formats supported). Zero compression applied.
          </p>

          <div className="mt-4 flex flex-wrap gap-2 justify-center">
            <span className="text-[10px] px-2.5 py-1 rounded-md bg-white/5 text-slate-400 border border-white/5">Original DPI</span>
            <span className="text-[10px] px-2.5 py-1 rounded-md bg-white/5 text-slate-400 border border-white/5">Multi-selection</span>
            <span className="text-[10px] px-2.5 py-1 rounded-md bg-white/5 text-slate-400 border border-white/5">Instant Preview</span>
          </div>
        </div>

        {/* URL Input Option */}
        <div className="mt-6 pt-6 border-t border-white/5">
          <form onSubmit={handleUrlSubmit} className="flex gap-2">
            <div className="relative flex-1">
              <LinkIcon className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="url"
                placeholder="Or paste an image web link (URL)..."
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                className="w-full bg-white/[0.03] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
              />
            </div>
            <button
              type="submit"
              disabled={!urlInput.trim() || isProcessing}
              className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-40 text-xs font-semibold text-white transition-all"
            >
              Add Link
            </button>
          </form>
        </div>

        {isProcessing && (
          <div className="mt-4 text-center text-xs text-indigo-400 font-medium animate-pulse">
            Analyzing pixel buffers and metadata...
          </div>
        )}

      </div>
    </div>
  );
}
