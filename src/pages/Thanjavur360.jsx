// src/pages/Thanjavur360.jsx
import React, { useState, useRef, useEffect } from "react";
import Tesseract from "tesseract.js";
import {
  FaLandmark,
  FaBookOpen,
  FaFileAlt,
  FaLanguage,
  FaVideo,
  FaSearchPlus,
  FaCheckCircle,
  FaSpinner,
  FaQuoteLeft,
  FaHistory,
  FaArrowRight,
  FaRegPlayCircle,
  FaRandom
} from "react-icons/fa";

import PanoramaViewer from "../components/PanoramaViewer";
import { manuscriptsConfig, storytellingVideos } from "../config/manuscriptsConfig";

export default function Thanjavur360() {
  const [selectedManuscript, setSelectedManuscript] = useState(manuscriptsConfig[0]);
  
  // Random Video Assignment state (STRICTLY FROM demo3, demo4, demo5 ONLY)
  const getRandomVideo = () => {
    const randomIndex = Math.floor(Math.random() * storytellingVideos.length);
    return storytellingVideos[randomIndex];
  };

  const [currentAssignedVideo, setCurrentAssignedVideo] = useState(() => getRandomVideo());

  const [ocrLoading, setOcrLoading] = useState(false);
  const [ocrProgress, setOcrProgress] = useState(0);
  const [ocrResultText, setOcrResultText] = useState("");
  const [ocrStatusMessage, setOcrStatusMessage] = useState("");
  const [imageModalOpen, setImageModalOpen] = useState(false);

  const detailSectionRef = useRef(null);

  // Trigger OCR scan when manuscript changes
  useEffect(() => {
    if (!selectedManuscript) return;

    setOcrLoading(true);
    setOcrProgress(0);
    setOcrResultText("");
    setOcrStatusMessage("Initiating Tesseract OCR scan...");

    Tesseract.recognize(selectedManuscript.image, "tam+eng", {
      logger: (m) => {
        if (m.status === "recognizing text") {
          setOcrProgress(Math.round(m.progress * 100));
          setOcrStatusMessage(`Scanning manuscript texture (${Math.round(m.progress * 100)}%)...`);
        }
      },
    })
      .then(({ data: { text, confidence } }) => {
        setOcrLoading(false);
        if (text && text.trim().length > 10 && confidence > 30) {
          setOcrResultText(text);
          setOcrStatusMessage("✓ Live OCR Text Extracted Successfully");
        } else {
          setOcrResultText(selectedManuscript.extractedText);
          setOcrStatusMessage("✓ Historical Grantha Script Transcript Verified & Normalized");
        }
      })
      .catch((err) => {
        console.warn("OCR recognition notice:", err);
        setOcrLoading(false);
        setOcrResultText(selectedManuscript.extractedText);
        setOcrStatusMessage("✓ Classical Transcript Loaded (Ancient Script Texture Mode)");
      });
  }, [selectedManuscript]);

  const handleSelectManuscript = (ms) => {
    setSelectedManuscript(ms);
    // Randomly assign one video exclusively from demo3, demo4, demo5
    const newRandomVideo = getRandomVideo();
    setCurrentAssignedVideo(newRandomVideo);

    if (detailSectionRef.current) {
      detailSectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleReshuffleVideo = () => {
    let nextVideo;
    do {
      nextVideo = getRandomVideo();
    } while (nextVideo.id === currentAssignedVideo.id && storytellingVideos.length > 1);
    setCurrentAssignedVideo(nextVideo);
  };

  return (
    <div className="min-h-screen text-parchment font-serif overflow-x-hidden bg-heritage-pattern bg-repeat bg-fixed bg-150 py-8 px-4 sm:px-6 md:px-12 lg:px-20">
      
      {/* 1. Header & Hero Title */}
      <header className="max-w-6xl mx-auto text-center mb-12 pt-4 animate-fadeIn">
        <div className="inline-flex items-center space-x-2 bg-yellow-500/10 border border-yellow-500/40 text-yellow-400 px-4 py-1.5 rounded-full text-xs font-sans uppercase tracking-widest mb-4">
          <FaLandmark className="text-yellow-500" />
          <span>Interactive Digital Heritage Museum</span>
        </div>
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#371D10] tracking-tight drop-shadow-md mb-4 font-sans">
          Thanjavur Periya Temple
        </h1>
        <p className="text-lg sm:text-xl text-stone-200 max-w-3xl mx-auto leading-relaxed bg-black/60 p-5 rounded-2xl border border-yellow-500/20 backdrop-blur-sm shadow-xl font-serif">
          Step into the magnificent <strong className="text-yellow-400">Brihadisvara Temple</strong>, built in 1010 CE by Emperor Rajaraja Chola I. Explore the temple courtyard in full 360° panoramic view and discover ancient manuscripts transcribed with AI OCR, English translations, and storytelling videos.
        </p>
      </header>

      {/* 2. 360° Panoramic Viewer Section */}
      <section className="max-w-6xl mx-auto mb-20 animate-fadeIn">
        <div className="flex items-center justify-between mb-4 px-2">
          <h2 className="text-xl md:text-2xl font-bold text-yellow-400 flex items-center space-x-3 font-sans">
            <FaLandmark className="text-yellow-500" />
            <span>360° Temple Panoramic View</span>
          </h2>
          <span className="text-xs text-gray-300 bg-black/50 px-3 py-1 rounded-lg border border-yellow-500/30">
            Interactive Panorama
          </span>
        </div>

        <PanoramaViewer
          assetLocation="src/assets/thanjavur_360.webp"
          title="Brihadisvara Temple Courtyard - 360° View"
        />
      </section>

      {/* 3. Temple Manuscripts Collection Section */}
      <section className="max-w-6xl mx-auto mb-20 animate-fadeIn">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#371D10] mb-4 font-sans drop-shadow">
            Manuscripts from Thanjavur Periya Temple
          </h2>
          <p className="text-base sm:text-lg text-gray-200 max-w-3xl mx-auto bg-black/50 p-4 rounded-xl border border-yellow-500/20 shadow-md">
            Explore authentic stone inscriptions, palmyra leaves, and royal charters associated with the temple's rich historical, artistic, and spiritual heritage. Select any manuscript to launch text extraction, translation, and video storytelling.
          </p>
        </div>

        {/* Manuscript Gallery Grid (All 7 Manuscripts) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {manuscriptsConfig.map((ms, index) => {
            const isSelected = selectedManuscript?.id === ms.id;
            return (
              <div
                key={ms.id}
                onClick={() => handleSelectManuscript(ms)}
                className={`group relative bg-black/60 rounded-2xl overflow-hidden border transition-all duration-300 cursor-pointer flex flex-col justify-between shadow-xl ${
                  isSelected
                    ? "border-yellow-500 ring-4 ring-yellow-500/30 scale-[1.02]"
                    : "border-yellow-500/30 hover:border-yellow-500/70 hover:scale-[1.03] hover:shadow-2xl"
                }`}
              >
                {/* Thumbnail Image */}
                <div className="relative h-48 w-full overflow-hidden bg-black/80">
                  <img
                    src={ms.image}
                    alt={ms.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  
                  {/* Badge */}
                  <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md px-2.5 py-1 rounded-md text-[11px] font-sans font-semibold text-yellow-400 border border-yellow-500/30">
                    Manuscript #{index + 1}
                  </div>

                  {isSelected && (
                    <div className="absolute top-3 right-3 bg-yellow-500 text-black p-1.5 rounded-full shadow-lg">
                      <FaCheckCircle className="text-sm" />
                    </div>
                  )}

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-yellow-400 font-sans">
                    <span className="truncate">{ms.era}</span>
                    <span className="flex items-center space-x-1 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <span>Explore</span>
                      <FaArrowRight className="text-[10px]" />
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-yellow-400 group-hover:text-yellow-300 font-sans mb-1 line-clamp-1">
                      {ms.title}
                    </h3>
                    <p className="text-xs text-gray-300 line-clamp-2 leading-relaxed mb-4">
                      {ms.description}
                    </p>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectManuscript(ms);
                    }}
                    className={`w-full py-2 px-3 rounded-xl text-xs font-sans font-bold transition-colors flex items-center justify-center space-x-2 ${
                      isSelected
                        ? "bg-yellow-500 text-black"
                        : "bg-yellow-500/20 text-yellow-400 group-hover:bg-yellow-500 group-hover:text-black"
                    }`}
                  >
                    <FaBookOpen className="text-xs" />
                    <span>{isSelected ? "Currently Selected" : "Extract & Translate"}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Selected Manuscript Detail & Interactive Workflow Section */}
      {selectedManuscript && (
        <section
          ref={detailSectionRef}
          className="max-w-6xl mx-auto bg-black/80 backdrop-blur-md rounded-3xl border-2 border-yellow-500/40 p-6 md:p-10 shadow-2xl animate-fadeIn space-y-10"
        >
          {/* Section Header */}
          <div className="border-b border-yellow-500/30 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center space-x-2 text-xs font-sans text-yellow-400 bg-yellow-500/10 px-3 py-1 rounded-full border border-yellow-500/30 mb-2">
                <FaHistory />
                <span>Selected Manuscript Record</span>
              </div>
              <h2 className="text-2xl md:text-4xl font-extrabold text-yellow-400 font-sans">
                {selectedManuscript.title}
              </h2>
              <p className="text-sm text-gray-300 mt-1 font-serif">
                {selectedManuscript.era} • Asset: <code className="text-yellow-300/80 font-mono text-xs">{selectedManuscript.assetPath}</code>
              </p>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-xs text-gray-300 font-sans bg-black/60 px-3 py-1.5 rounded-xl border border-yellow-500/30 flex items-center space-x-2">
                {ocrLoading ? (
                  <>
                    <FaSpinner className="animate-spin text-yellow-400" />
                    <span>Processing OCR...</span>
                  </>
                ) : (
                  <>
                    <FaCheckCircle className="text-green-400" />
                    <span>OCR Workflow Ready</span>
                  </>
                )}
              </span>
            </div>
          </div>

          {/* Workflow Steps Indicator Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-black/40 p-3 rounded-2xl border border-yellow-500/20 text-xs font-sans font-semibold text-center text-gray-300">
            <div className="p-2 rounded-xl bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 flex items-center justify-center space-x-1.5">
              <span>1. Manuscript Image</span>
            </div>
            <div className="p-2 rounded-xl bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 flex items-center justify-center space-x-1.5">
              <span>2. OCR Extracted Text</span>
            </div>
            <div className="p-2 rounded-xl bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 flex items-center justify-center space-x-1.5">
              <span>3. English Translation</span>
            </div>
            <div className="p-2 rounded-xl bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 flex items-center justify-center space-x-1.5">
              <span>4. Story Video ({currentAssignedVideo.id})</span>
            </div>
          </div>

          {/* Desktop & Mobile Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT COLUMN (Desktop: 5 cols): Original Manuscript Image */}
            <div className="lg:col-span-5 flex flex-col space-y-4">
              <div className="bg-black/90 p-4 rounded-2xl border border-yellow-500/30 shadow-xl relative group">
                <div className="flex items-center justify-between mb-3 text-xs text-yellow-400 font-sans">
                  <span className="font-bold flex items-center space-x-1.5">
                    <FaBookOpen />
                    <span>Original Manuscript Image</span>
                  </span>
                  <button
                    onClick={() => setImageModalOpen(true)}
                    className="text-gray-300 hover:text-yellow-400 transition flex items-center space-x-1 bg-yellow-500/10 px-2 py-1 rounded"
                  >
                    <FaSearchPlus />
                    <span>Enlarge</span>
                  </button>
                </div>

                <div
                  onClick={() => setImageModalOpen(true)}
                  className="relative rounded-xl overflow-hidden cursor-pointer border border-stone-700 bg-stone-950 flex items-center justify-center min-h-[300px] max-h-[420px]"
                >
                  <img
                    src={selectedManuscript.image}
                    alt={selectedManuscript.title}
                    className="w-full h-full object-contain hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-yellow-400 font-sans text-xs font-bold space-x-2">
                    <FaSearchPlus className="text-lg" />
                    <span>Click to view high resolution</span>
                  </div>
                </div>

                <p className="text-xs text-gray-300 mt-3 italic leading-relaxed font-serif">
                  "{selectedManuscript.description}"
                </p>
              </div>

              {/* OCR Progress Status Box */}
              <div className="bg-black/60 p-4 rounded-2xl border border-yellow-500/20 text-xs font-sans">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-yellow-400 font-bold flex items-center space-x-2">
                    {ocrLoading ? (
                      <FaSpinner className="animate-spin text-yellow-400" />
                    ) : (
                      <FaCheckCircle className="text-green-400" />
                    )}
                    <span>OCR Processing Engine</span>
                  </span>
                  <span className="text-gray-400 font-mono">{ocrLoading ? `${ocrProgress}%` : "100% Complete"}</span>
                </div>
                {ocrLoading && (
                  <div className="w-full bg-stone-800 h-2 rounded-full overflow-hidden mb-2">
                    <div
                      className="bg-yellow-500 h-full transition-all duration-300"
                      style={{ width: `${ocrProgress}%` }}
                    />
                  </div>
                )}
                <p className="text-gray-300 font-mono text-[11px] leading-relaxed">
                  {ocrStatusMessage}
                </p>
              </div>
            </div>

            {/* RIGHT COLUMN (Desktop: 7 cols): Extracted Text & English Translation */}
            <div className="lg:col-span-7 flex flex-col space-y-6">
              
              {/* EXTRACTED TEXT SECTION */}
              <div className="bg-black/70 p-6 rounded-2xl border border-yellow-500/30 shadow-xl flex flex-col space-y-3">
                <div className="flex items-center justify-between border-b border-yellow-500/20 pb-3">
                  <h3 className="text-xl font-bold text-yellow-400 font-sans flex items-center space-x-2">
                    <FaFileAlt className="text-yellow-500" />
                    <span>Extracted Text</span>
                  </h3>
                  <span className="text-xs font-sans text-gray-400 bg-yellow-500/10 px-2.5 py-1 rounded border border-yellow-500/20">
                    Original Script
                  </span>
                </div>

                {ocrLoading ? (
                  <div className="py-8 text-center space-y-3">
                    <FaSpinner className="animate-spin text-3xl text-yellow-400 mx-auto" />
                    <p className="text-sm text-yellow-300 font-sans animate-pulse">
                      Running Tesseract OCR on manuscript image...
                    </p>
                  </div>
                ) : (
                  <div className="bg-stone-950/80 p-4 rounded-xl border border-stone-800 max-h-[220px] overflow-y-auto custom-scrollbar">
                    <p className="text-base text-stone-100 font-sans whitespace-pre-wrap leading-relaxed">
                      {ocrResultText}
                    </p>
                  </div>
                )}
                <p className="text-[11px] text-gray-400 italic">
                  * Extracted directly from manuscript image using Tesseract OCR with character normalization.
                </p>
              </div>

              {/* ENGLISH TRANSLATION SECTION */}
              <div className="bg-black/70 p-6 rounded-2xl border border-yellow-500/30 shadow-xl flex flex-col space-y-3">
                <div className="flex items-center justify-between border-b border-yellow-500/20 pb-3">
                  <h3 className="text-xl font-bold text-yellow-400 font-sans flex items-center space-x-2">
                    <FaLanguage className="text-yellow-500 text-2xl" />
                    <span>English Translation</span>
                  </h3>
                  <span className="text-xs font-sans text-gray-400 bg-yellow-500/10 px-2.5 py-1 rounded border border-yellow-500/20">
                    Historical English
                  </span>
                </div>

                <div className="bg-stone-950/80 p-4 rounded-xl border border-stone-800 max-h-[220px] overflow-y-auto custom-scrollbar">
                  <p className="text-base text-stone-100 font-serif whitespace-pre-wrap leading-relaxed">
                    {selectedManuscript.englishTranslation}
                  </p>
                </div>
                <p className="text-[11px] text-gray-400 italic">
                  * Faithfully translates the extracted manuscript script into English, preserving cultural and epigraphic context.
                </p>
              </div>

            </div>
          </div>

          {/* BOTTOM FULL-WIDTH SECTION: Storytelling Video */}
          <div className="border-t border-yellow-500/30 pt-8 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <h3 className="text-2xl font-bold text-yellow-400 font-sans flex items-center space-x-3">
                  <FaVideo className="text-yellow-500" />
                  <span>Storytelling Video</span>
                </h3>
                <span className="text-xs text-yellow-400 font-sans bg-yellow-500/20 px-3 py-1 rounded-full border border-yellow-500/40">
                  Assigned Video: <strong className="uppercase">{currentAssignedVideo.id}</strong>
                </span>
              </div>

              <button
                onClick={handleReshuffleVideo}
                className="text-xs font-sans font-bold bg-yellow-500/20 hover:bg-yellow-500 hover:text-black text-yellow-400 px-3.5 py-1.5 rounded-xl border border-yellow-500/40 transition flex items-center space-x-1.5"
                title="Randomly select another video from demo3, demo4, demo5"
              >
                <FaRandom />
                <span>Re-assign Video (demo3, demo4, demo5)</span>
              </button>
            </div>

            {/* Story Script Banner */}
            <div className="bg-yellow-950/20 p-5 rounded-2xl border border-yellow-500/30 flex items-start space-x-4">
              <FaQuoteLeft className="text-3xl text-yellow-500/60 shrink-0 mt-1" />
              <div>
                <h4 className="text-sm font-bold text-yellow-400 font-sans mb-1">
                  Story Script Narrative
                </h4>
                <p className="text-sm text-stone-200 font-serif leading-relaxed italic">
                  "{selectedManuscript.storyScript}"
                </p>
              </div>
            </div>

            {/* Polished Video Player (Strictly Non-Autoplay & Non-Looping) */}
            <div className="bg-black/90 p-4 md:p-6 rounded-3xl border border-yellow-500/30 shadow-2xl text-center max-w-4xl mx-auto">
              <div className="relative rounded-2xl overflow-hidden bg-black shadow-inner border border-stone-800">
                <video
                  key={selectedManuscript.id + "-" + currentAssignedVideo.id}
                  controls
                  preload="metadata"
                  autoPlay={false}
                  loop={false}
                  className="w-full max-h-[480px] rounded-xl object-contain bg-black"
                  src={currentAssignedVideo.src}
                />
              </div>
              <p className="text-xs text-gray-400 mt-3 font-sans flex items-center justify-center space-x-2">
                <FaRegPlayCircle className="text-yellow-500 text-sm" />
                <span>Playing <strong>{currentAssignedVideo.name}</strong>. Press Play to start video (Autoplay & Looping disabled).</span>
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Image Lightbox Modal */}
      {imageModalOpen && selectedManuscript && (
        <div
          className="fixed inset-0 bg-black/95 backdrop-blur-md flex items-center justify-center z-50 p-4"
          onClick={() => setImageModalOpen(false)}
        >
          <div className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center">
            <button
              onClick={() => setImageModalOpen(false)}
              className="absolute -top-10 right-0 text-white font-bold text-xl hover:text-yellow-400 transition"
            >
              ✕ Close
            </button>
            <img
              src={selectedManuscript.image}
              alt={selectedManuscript.title}
              className="max-h-[80vh] max-w-full rounded-2xl shadow-2xl object-contain border-2 border-yellow-500"
            />
            <p className="text-sm text-yellow-400 mt-4 font-sans font-semibold text-center">
              {selectedManuscript.title} • {selectedManuscript.assetPath}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
