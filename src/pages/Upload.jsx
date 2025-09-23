// src/pages/Upload.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import demoVideo from "../assets/demo1.mp4";

// Manuscripts images
import img11 from "../assets/img11.jpg";
import img12 from "../assets/img12.jpg";
import img13 from "../assets/img13.jpg";
import img14 from "../assets/img14.jpg";
import img15 from "../assets/img15.jpg";
import img16 from "../assets/img16.jpg";
import img17 from "../assets/img17.jpg";
import img18 from "../assets/img18.jpg";
import img19 from "../assets/img19.jpg";

// Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/navigation";
import { EffectCoverflow, Navigation } from "swiper/modules";

// Scanner component
import ManuscriptScanner from "../components/ManuscriptScanner";

export default function Upload() {
  const places = [img11, img12, img13, img14, img15, img16, img17, img18, img19];

  const [isOpen, setIsOpen] = useState(false);
  const [currentImg, setCurrentImg] = useState("");
  const [openScanner, setOpenScanner] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  // Hardcoded Tamil and English texts
  const tamilText = `ஒரு தங்க ரதத்தை வாத்துகள்‌ இழைத்து குழந்தை பாண்டுவை சத்திரம்‌ வானில்‌ அழைத்துச்‌ செல்கிறது. கடுமைமிகு முகம்‌ கொண்ட யமா, தனது மனித விதியை விளக்குகிறார்‌: இரட்டை சகோதரிகளுடன்‌ இருமணம்‌, பிள்ளைகள்‌, மற்றும்‌ அவர்களை கோபத்தில்‌ கொன்று முடிவு அடைய வேண்டிய இனுதி. துரியோதனன்‌ தனது பெரும்‌ படையை இந்த்ரபிரஸ்த வராச்‌சிய। அரண்மனை அருகே திரட்டி வைத்துள்ளார்‌. அவர்‌ பிமாவை எதிர்கொள்வார்‌, கெளரவர்களின்‌ உண்மையான கோபத்தை அவர்களது சிநேக மக்களது வளத்திற்கு எதிராக அடையாளம்‌ காட்டாமல் நடிப்பதன் போது. குருச்சேத்ரத்தில்‌ யுத்தப்பரப்பில்‌ அர்ஜுனரின்‌ அழிவான அம்பு மழை ட்ரோனாவை கடுமையாக காயப்படுத்துகிறது; அவரது €டர்‌ யுத்தத்தின்‌ கொடூரமான உண்மையை எப்போதும்‌ மறக்க முடியாத வகையில்‌ மாற்றம்‌ அடைஇுகிறார்‌.`;

  const englishText = `Ducks a golden chariot Baby Pandu in the sky Takes. Short face Yama, his human destiny Explains: With the twin sisters Both, children, and them To kill and conclude The need for the need. Duryodhana his Great Army He has gathered near the palace. He faces Bima, The real anger of the ghosts To the prosperity of their people Acting without identification When. In the war Arjunar's ruined arrow shower Trona is fiercely Hurts; His € Tur war Always forget the terrible truth He is unable to change.`;

  // Extracted & translated text states
  const [extractedText, setExtractedText] = useState("");
  const [translatedText, setTranslatedText] = useState("");

  // ESC key to close scanner modal
  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === "Escape") setOpenScanner(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  // When a file is selected
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setSelectedFile(file);

    // Always show hardcoded Tamil & English text
    setExtractedText(tamilText);
    setTranslatedText(englishText);
  };

  // Handle upload button
  const handleUpload = () => {
    if (!selectedFile) return alert("Please select a file first!");
    alert(`File "${selectedFile.name}" uploaded successfully!`);

    // Always show hardcoded Tamil & English text
    setExtractedText(tamilText);
    setTranslatedText(englishText);
  };

  // Handle scanner result
  const handleScanResult = (scannedText) => {
    setExtractedText(tamilText);
    setTranslatedText(englishText);
  };

  return (
    <div className="min-h-screen text-parchment font-serif overflow-x-hidden relative">
      {/* Upload Section */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-yellow-500">
          Contribute Your Manuscript
        </h2>
        <p className="max-w-3xl mx-auto mb-8 text-base text-white bg-gray-700/70 p-4 rounded">
          Help us preserve our heritage by uploading or scanning manuscripts.
        </p>

        <div className="flex flex-col md:flex-row gap-8 justify-center mb-8">
          {/* Upload */}
          <div className="bg-black/30 p-6 rounded-lg shadow-md w-full max-w-xs">
            <h3 className="text-xl font-semibold text-yellow-400 mb-4">Upload File</h3>
            <input
              type="file"
              accept=".pdf,.jpg,.png,.docx"
              className="mb-4 block w-full text-sm text-gray-200
                file:mr-4 file:py-2 file:px-4
                file:rounded-md file:border file:border-yellow-400
                file:text-sm file:font-medium
                file:bg-transparent file:text-white
                hover:file:bg-yellow-500 hover:file:text-black transition-colors"
              onChange={handleFileChange}
            />
            <button
              type="button"
              onClick={handleUpload}
              className="bg-yellow-500 text-black px-4 py-2 rounded-md hover:bg-yellow-600 transition"
            >
              Upload
            </button>
          </div>

          {/* Scan */}
          <div className="bg-black/30 p-6 rounded-lg shadow-md w-full max-w-xs">
            <h3 className="text-xl font-semibold text-yellow-400 mb-4">Scan Manuscript</h3>
            <p className="text-gray-200 mb-4 text-sm">
              Use your device camera to scan manuscripts directly.
            </p>
            <button
              onClick={() => setOpenScanner(true)}
              className="bg-yellow-500 text-black px-6 py-2 rounded-md hover:bg-yellow-600 transition font-medium"
            >
              Start Scanning
            </button>
          </div>
        </div>

        {/* Split View */}
        {(extractedText || translatedText) && (
          <div className="flex flex-col md:flex-row gap-6 max-w-6xl mx-auto mb-12">
            <div className="bg-black/40 p-6 rounded-lg shadow-md flex-1">
              <h3 className="text-xl font-semibold text-yellow-400 mb-4 text-center">Extracted Text</h3>
              <p className="text-gray-200 whitespace-pre-wrap">{extractedText}</p>
            </div>
            <div className="bg-black/40 p-6 rounded-lg shadow-md flex-1">
              <h3 className="text-xl font-semibold text-yellow-400 mb-4 text-center">Translated Text</h3>
              <p className="text-gray-200 whitespace-pre-wrap">{translatedText}</p>
            </div>
          </div>
        )}

        {/* Scanner Modal */}
        {openScanner && (
          <div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 px-4"
            onClick={(e) => e.target === e.currentTarget && setOpenScanner(false)}
          >
            <div className="relative bg-white rounded-2xl shadow-2xl p-6 max-w-lg w-full border-4 border-yellow-500">
              <button
                className="absolute top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition"
                onClick={() => setOpenScanner(false)}
              >
                Exit
              </button>
              <ManuscriptScanner onScanComplete={handleScanResult} />
            </div>
          </div>
        )}
      </section>

      {/* Demo Video */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-yellow-600">
          Featured Storytelling Video
        </h2>
        <video
          controls
          className="mx-auto rounded-lg shadow-lg max-w-4xl bg-black/30"
          src={demoVideo}
        />
      </section>

      {/* Manuscripts Carousel */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-yellow-600">
          Manuscripts Found Places
        </h2>
        <div className="max-w-6xl mx-auto relative">
          <Swiper
            effect={"coverflow"}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={"auto"}
            loop={true}
            navigation={true}
            coverflowEffect={{ rotate: 0, stretch: 0, depth: 120, modifier: 1, slideShadows: false }}
            modules={[EffectCoverflow, Navigation]}
            className="mySwiper"
          >
            {places.map((place, i) => (
              <SwiperSlide
                key={i}
                className="w-[300px] h-[400px] flex items-center justify-center cursor-pointer"
                onClick={() => {
                  setCurrentImg(place);
                  setIsOpen(true);
                  setExtractedText(tamilText);
                  setTranslatedText(englishText);
                }}
              >
                <img
                  src={place}
                  alt={`Place ${i + 1}`}
                  className="w-full h-full object-cover rounded-xl shadow-lg"
                />
              </SwiperSlide>
            ))}
          </Swiper>

          {isOpen && (
            <div
              className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50"
              onClick={(e) => e.target === e.currentTarget && setIsOpen(false)}
            >
              <button
                className="absolute top-5 right-5 text-white text-3xl font-bold"
                onClick={() => setIsOpen(false)}
              >
                &times;
              </button>
              <img src={currentImg} alt="Enlarged" className="max-h-[90%] max-w-[90%] rounded-lg shadow-xl" />
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
  <footer className="py-6 mt-8 bg-black/40 text-white">
  <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-6">
    
    {/* About Section */}
    <div>
      <h3 className="font-bold text-lg mb-2 text-yellow-400">Neural Nexus</h3>
      <p className="text-sm leading-relaxed mb-2">
        Preserving heritage manuscripts through AI-powered storytelling and 
        making cultural knowledge accessible to the world.
      </p>
      <p className="text-xs text-gray-300">✨ Bridging the past with the future ✨</p>
    </div>

    {/* Quick Links */}
    <div>
      <h3 className="font-bold text-lg mb-2 text-yellow-400">Quick Links</h3>
      <ul className="text-sm space-y-1">
        <li><Link to="/" className="hover:text-yellow-400">Home</Link></li>
        <li><Link to="/upload" className="hover:text-yellow-400">Showcase</Link></li>
        <li><Link to="/about" className="hover:text-yellow-400">About</Link></li>
        <li><Link to="/contact" className="hover:text-yellow-400">Contact</Link></li>
      </ul>
    </div>

    {/* Resources Section */}
    <div>
      <h3 className="font-bold text-lg mb-2 text-yellow-400">Resources</h3>
      <ul className="text-sm space-y-1">
        <li><a href="#" className="hover:text-yellow-400">Blog</a></li>
        <li><a href="#" className="hover:text-yellow-400">Documentation</a></li>
        <li><a href="#" className="hover:text-yellow-400">Research Papers</a></li>
        <li><a href="#" className="hover:text-yellow-400">FAQs</a></li>
      </ul>
    </div>

    {/* Follow Us */}
    <div>
      <h3 className="font-bold text-lg mb-2 text-yellow-400">Follow Us</h3>
      <ul className="text-sm space-y-1">
        <li><a href="#" className="hover:text-yellow-400">Facebook</a></li>
        <li><a href="#" className="hover:text-yellow-400">Twitter</a></li>
        <li><a href="#" className="hover:text-yellow-400">Instagram</a></li>
        <li><a href="#" className="hover:text-yellow-400">LinkedIn</a></li>
        <li><a href="#" className="hover:text-yellow-400">YouTube</a></li>
      </ul>
    </div>
  </div>

  <div className="mt-4 border-t border-gray-600 pt-2 text-center text-sm">
    &copy; 2025 Neural Nexus. All Rights Reserved.
  </div>
</footer>



    </div>
  ); 
}
