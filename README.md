# UltraFrame - High-Fidelity Photo Showcase UI 📸

A modern, lossless, and ultra-high-resolution image showcase built with **React**, **Vite**, and **Tailwind CSS**. Designed specifically so that image quality is never degraded or downsampled.

---

## 🌟 Key Features

1. **Zero Quality Loss (Lossless Presentation)**:
   - Images are rendered with native pixel sharpness without compression or downsampling.
   - Preserves original aspect ratios (Masonry layout, 2-Col, 3-Col, and 4-Col grid modes).
   - "Crisp Pixel Precision" vs "Smooth Anti-aliased" rendering toggle.

2. **1:1 Actual Pixels & Lightbox Zoom**:
   - Click any photo to open the fullscreen Lightbox.
   - **1:1 Pixels button**: Instantly preview photos at their raw 100% native resolution.
   - Smooth Zoom up to 400% with Mouse Wheel or buttons.
   - Drag/Pan around the image when zoomed in.
   - 90° rotation and keyboard navigation (`←` / `→` arrows, `+` / `-` zoom, `Esc` to close).

3. **Instant Drag & Drop / File Upload**:
   - Click **"Add Photos"** or drag and drop photos anywhere from your computer.
   - Supports multi-selection (JPG, PNG, WEBP, AVIF, RAW, etc.).
   - Automatically reads true pixel dimensions (`width × height`), file size, and orientation.
   - Also supports direct image URLs.

4. **Side-by-Side Comparison Mode**:
   - Select 2 photos and click **Compare** to inspect differences in lighting, sharpness, and details with synchronized zoom.

5. **Download Original**:
   - Single-click download button for full original quality files.

---

## 🚀 How to Run

1. Open a terminal in this directory:
   ```bash
   cd c:\Users\ky240\Downloads\Aakash
   ```

2. Start the dev server:
   ```bash
   npm run dev
   ```

3. Open your browser at:
   `http://localhost:5173`

---

## 📁 Adding Your Friend's Photos

- **Quick Way (Recommended)**: Just run `npm run dev`, open the browser, and click **"Add / Drop Friend's Photos"** (or drag and drop the files directly onto the UI).
- **Code Way**: You can also place images in the `public/` directory and list them in [src/data/sampleImages.js](file:///c:/Users/ky240/Downloads/Aakash/src/data/sampleImages.js).
