import React, { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import LightboxModal from './components/LightboxModal';
import { realImages } from './data/realImages';

export default function App() {
  const [images] = useState(realImages);
  const [activeLightboxImage, setActiveLightboxImage] = useState(null);
  const lenisRef = useRef(null);

  // Initialize Lenis Buttery-Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.1,
      touchMultiplier: 1.8,
      infinite: false,
    });

    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    const rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  // Pause smooth scroll when Lightbox modal is open
  useEffect(() => {
    if (lenisRef.current) {
      if (activeLightboxImage) {
        lenisRef.current.stop();
        document.body.style.overflow = 'hidden';
      } else {
        lenisRef.current.start();
        document.body.style.overflow = '';
      }
    }
  }, [activeLightboxImage]);

  const currentIndex = activeLightboxImage 
    ? images.findIndex(img => img.id === activeLightboxImage.id) 
    : -1;

  const handleNextLightbox = () => {
    if (currentIndex >= 0 && currentIndex < images.length - 1) {
      setActiveLightboxImage(images[currentIndex + 1]);
    }
  };

  const handlePrevLightbox = () => {
    if (currentIndex > 0) {
      setActiveLightboxImage(images[currentIndex - 1]);
    }
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 p-2 sm:p-6 lg:p-8">
      {/* Pure Image Showcase - Fully Mobile Responsive Masonry with Smooth Scroll */}
      <main className="max-w-7xl mx-auto">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-3 sm:gap-6 space-y-3 sm:space-y-6">
          {images.map((image, idx) => (
            <div key={image.id} className="break-inside-avoid">
              <div 
                onClick={() => setActiveLightboxImage(image)}
                className="group relative rounded-xl sm:rounded-2xl overflow-hidden bg-[#0c101a] border border-white/5 hover:border-white/20 active:scale-[0.99] cursor-pointer transition-all duration-300 hover:shadow-2xl"
              >
                {/* Instant High-DPI preview */}
                <img
                  src={image.thumbUrl || image.url}
                  alt={image.title}
                  fetchPriority={idx < 4 ? "high" : "auto"}
                  decoding="async"
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.01]"
                  style={{ imageRendering: 'crisp-edges' }}
                />
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Lightbox Modal on Click - Loads Raw 100% Master Resolution */}
      <LightboxModal
        image={activeLightboxImage}
        onClose={() => setActiveLightboxImage(null)}
        onNext={handleNextLightbox}
        onPrev={handlePrevLightbox}
        hasNext={currentIndex < images.length - 1}
        hasPrev={currentIndex > 0}
        renderMode="crisp"
        setRenderMode={() => {}}
      />
    </div>
  );
}
