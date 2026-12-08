// src/components/PanoramaViewer.jsx
import React, { useRef, useState, useEffect, useCallback } from "react";
import {
  FaCompass,
  FaSearchPlus,
  FaSearchMinus,
  FaRedo,
  FaExpand,
  FaCompress,
  FaInfoCircle,
  FaEye
} from "react-icons/fa";
import thanjavur360Img from "../assets/thanjavur_360.webp";

export default function PanoramaViewer({
  imageSrc = thanjavur360Img,
  assetLocation = "src/assets/thanjavur_360.webp",
  title = "Thanjavur Periya Temple - 360° Panoramic View"
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  // Panorama View State
  const [yaw, setYaw] = useState(0); // Horizontal angle degrees (-180 to 180)
  const [pitch, setPitch] = useState(0); // Vertical angle degrees (-60 to 60)
  const [zoom, setZoom] = useState(1); // Zoom scale factor (0.8 to 2.5)

  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  const imgRef = useRef(null);
  const animationFrameRef = useRef(null);

  // Load Image
  useEffect(() => {
    const img = new Image();
    img.src = imageSrc;
    img.onload = () => {
      imgRef.current = img;
      setIsLoaded(true);
      setLoadError(false);
    };
    img.onerror = () => {
      console.warn("360 Panorama image failed to load, falling back to procedural canvas mode.");
      setIsLoaded(false);
      setLoadError(true);
    };
  }, [imageSrc]);

  // Canvas Render Loop
  const renderCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    if (imgRef.current && isLoaded) {
      const img = imgRef.current;

      // Equirectangular / Cylindrical panorama projection calculation
      const fovWidth = (width / zoom) * 1.5;
      const fovHeight = (height / zoom) * 1.5;

      // Map yaw (-180..180) to image width (0..img.width)
      let normalizedYaw = ((yaw % 360) + 360) % 360; // 0 to 360
      const sourceX = (normalizedYaw / 360) * img.width;

      // Map pitch (-60..60) to image height offset
      const maxPitchOffset = img.height * 0.25;
      const sourceY = Math.max(
        0,
        Math.min(
          img.height - fovHeight,
          (img.height - fovHeight) / 2 + (pitch / 60) * maxPitchOffset
        )
      );

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      // Draw primary viewport
      ctx.drawImage(
        img,
        sourceX,
        sourceY,
        Math.min(fovWidth, img.width - sourceX),
        Math.min(fovHeight, img.height - sourceY),
        0,
        0,
        width,
        height
      );

      // Handle horizontal seam wrapping when panning across edge
      if (sourceX + fovWidth > img.width) {
        const remainingSourceW = fovWidth - (img.width - sourceX);
        const destW = (remainingSourceW / fovWidth) * width;
        ctx.drawImage(
          img,
          0,
          sourceY,
          remainingSourceW,
          Math.min(fovHeight, img.height - sourceY),
          width - destW,
          0,
          destW,
          height
        );
      }
    } else {
      // Fallback Procedural Heritage Museum Canvas View
      ctx.fillStyle = "#1c140d";
      ctx.fillRect(0, 0, width, height);

      // Decorative Grid & Horizon
      ctx.strokeStyle = "rgba(255, 215, 0, 0.15)";
      ctx.lineWidth = 2;

      const gridSpacing = 40 * zoom;
      const offsetX = (yaw * 3) % gridSpacing;
      const offsetY = (pitch * 3) % gridSpacing;

      for (let x = -gridSpacing; x < width + gridSpacing; x += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(x + offsetX, 0);
        ctx.lineTo(x + offsetX, height);
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.strokeStyle = "rgba(255, 215, 0, 0.4)";
      ctx.moveTo(0, height / 2 + offsetY);
      ctx.lineTo(width, height / 2 + offsetY);
      ctx.stroke();

      // Fallback text
      ctx.fillStyle = "#FFD700";
      ctx.font = "bold 20px serif";
      ctx.textAlign = "center";
      ctx.fillText(
        "Thanjavur Periya Temple - Interactive 360° Panorama Viewer",
        width / 2,
        height / 2 - 30
      );

      ctx.fillStyle = "#F5F1E7";
      ctx.font = "14px sans-serif";
      ctx.fillText(
        `Asset Location: ${assetLocation}`,
        width / 2,
        height / 2 + 10
      );
      ctx.fillText(
        `Yaw: ${Math.round(yaw)}° | Pitch: ${Math.round(pitch)}° | Zoom: ${zoom.toFixed(1)}x`,
        width / 2,
        height / 2 + 35
      );
    }
  }, [yaw, pitch, zoom, isLoaded, assetLocation]);

  // Handle Resize
  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current && canvasRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        canvasRef.current.width = rect.width;
        canvasRef.current.height = Math.max(400, rect.height || 500);
        renderCanvas();
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [renderCanvas]);

  // Render on view state change
  useEffect(() => {
    animationFrameRef.current = requestAnimationFrame(renderCanvas);
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [renderCanvas]);

  // Mouse & Touch Drag Controls
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const deltaX = e.clientX - dragStart.x;
    const deltaY = e.clientY - dragStart.y;

    const sensitivity = 0.25 / zoom;
    setYaw((prev) => (prev - deltaX * sensitivity) % 360);
    setPitch((prev) => Math.max(-60, Math.min(60, prev + deltaY * sensitivity)));

    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Touch Gesture Handling
  const handleTouchStart = (e) => {
    if (e.touches.length === 1) {
      setIsDragging(true);
      setDragStart({ x: e.touches[0].clientX, y: e.touches[0].clientY });
    }
  };

  const handleTouchMove = (e) => {
    if (!isDragging || e.touches.length !== 1) return;
    const deltaX = e.touches[0].clientX - dragStart.x;
    const deltaY = e.touches[0].clientY - dragStart.y;

    const sensitivity = 0.3 / zoom;
    setYaw((prev) => (prev - deltaX * sensitivity) % 360);
    setPitch((prev) => Math.max(-60, Math.min(60, prev + deltaY * sensitivity)));

    setDragStart({ x: e.touches[0].clientX, y: e.touches[0].clientY });
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  // Mouse Wheel Zoom
  const handleWheel = (e) => {
    e.preventDefault();
    const zoomDelta = e.deltaY < 0 ? 0.15 : -0.15;
    setZoom((prev) => Math.max(0.8, Math.min(2.5, prev + zoomDelta)));
  };

  // Zoom Button Controls
  const handleZoomIn = () => setZoom((prev) => Math.min(2.5, prev + 0.25));
  const handleZoomOut = () => setZoom((prev) => Math.max(0.8, prev - 0.25));
  const handleReset = () => {
    setYaw(0);
    setPitch(0);
    setZoom(1);
  };

  // Fullscreen Control
  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(err => {
        console.error("Fullscreen request failed:", err);
      });
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(err => {
        console.error("Exit fullscreen failed:", err);
      });
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[520px] md:h-[620px] rounded-2xl overflow-hidden shadow-2xl border-2 border-yellow-500/40 bg-black/90 group select-none transition-all duration-300"
    >
      {/* 360 Canvas */}
      <canvas
        ref={canvasRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onWheel={handleWheel}
        className={`w-full h-full object-cover ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
      />

      {/* Header Overlay */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-center pointer-events-none z-10">
        <div className="bg-black/80 backdrop-blur-md px-4 py-2 rounded-xl border border-yellow-500/40 flex items-center space-x-3 shadow-lg pointer-events-auto">
          <FaEye className="text-yellow-500 animate-pulse text-lg" />
          <div>
            <h3 className="text-sm md:text-base font-bold text-yellow-400 font-sans tracking-wide">
              {title}
            </h3>
            <p className="text-xs text-gray-300 font-serif hidden sm:block">
              Brihadisvara Temple Court & Grand Vimana
            </p>
          </div>
        </div>

        {/* Compass Angle Indicator */}
        <div className="bg-black/80 backdrop-blur-md px-3.5 py-2 rounded-xl border border-yellow-500/30 flex items-center space-x-2 text-xs text-yellow-400 font-mono shadow-lg pointer-events-auto">
          <FaCompass
            className="text-base text-yellow-400 transition-transform duration-200"
            style={{ transform: `rotate(${-yaw}deg)` }}
          />
          <span>{Math.round(((yaw % 360) + 360) % 360)}°</span>
        </div>
      </div>

      {/* Interactive Helper Hint Badge */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 bg-black/75 backdrop-blur-sm px-4 py-1.5 rounded-full border border-yellow-500/30 text-xs text-gray-200 font-sans pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity flex items-center space-x-2">
        <span>↔ Drag mouse or swipe to look around 360°</span>
        <span>•</span>
        <span>Scroll to zoom</span>
      </div>

      {/* Control Toolbar Overlay */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/85 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-yellow-500/50 flex items-center space-x-3 shadow-2xl z-20">
        {/* Zoom In */}
        <button
          onClick={handleZoomIn}
          title="Zoom In (+)"
          className="p-2.5 rounded-xl bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500 hover:text-black transition-all active:scale-95"
          aria-label="Zoom In"
        >
          <FaSearchPlus className="text-base" />
        </button>

        {/* Zoom Out */}
        <button
          onClick={handleZoomOut}
          title="Zoom Out (-)"
          className="p-2.5 rounded-xl bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500 hover:text-black transition-all active:scale-95"
          aria-label="Zoom Out"
        >
          <FaSearchMinus className="text-base" />
        </button>

        {/* Reset View */}
        <button
          onClick={handleReset}
          title="Reset View Orientation"
          className="p-2.5 rounded-xl bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500 hover:text-black transition-all active:scale-95"
          aria-label="Reset View"
        >
          <FaRedo className="text-base" />
        </button>

        <div className="h-6 w-px bg-yellow-500/30" />

        {/* Info Toggle */}
        <button
          onClick={() => setShowInfo(!showInfo)}
          title="Toggle Asset Info"
          className={`p-2.5 rounded-xl transition-all active:scale-95 ${showInfo ? "bg-yellow-500 text-black" : "bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30"}`}
          aria-label="Toggle Information"
        >
          <FaInfoCircle className="text-base" />
        </button>

        {/* Fullscreen Toggle */}
        <button
          onClick={toggleFullscreen}
          title="Toggle Fullscreen"
          className="p-2.5 rounded-xl bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500 hover:text-black transition-all active:scale-95"
          aria-label="Toggle Fullscreen Mode"
        >
          {isFullscreen ? <FaCompress className="text-base" /> : <FaExpand className="text-base" />}
        </button>
      </div>

      {/* Asset Information Modal Overlay */}
      {showInfo && (
        <div className="absolute inset-0 bg-black/90 backdrop-blur-md p-6 flex flex-col justify-center items-center text-center z-30 animate-fadeIn">
          <h4 className="text-xl font-bold text-yellow-400 mb-2 font-sans">
            360° Panoramic Asset Details
          </h4>
          <p className="text-sm text-gray-200 max-w-md mb-4 font-serif leading-relaxed">
            This viewer renders panoramic views of Brihadisvara Temple at Thanjavur. You can customize or replace the equirectangular panorama image at any time.
          </p>
          <div className="bg-black/60 p-3 rounded-lg border border-yellow-500/30 font-mono text-xs text-yellow-300 mb-6 max-w-md w-full">
            <p><span className="text-gray-400">Defined Asset Location:</span></p>
            <p className="font-bold underline mt-1">{assetLocation}</p>
          </div>
          <button
            onClick={() => setShowInfo(false)}
            className="bg-yellow-500 text-black font-bold px-6 py-2 rounded-xl hover:bg-yellow-600 transition"
          >
            Close Info
          </button>
        </div>
      )}
    </div>
  );
}
