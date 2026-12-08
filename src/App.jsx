// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Upload from "./pages/Upload";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Feedback from "./pages/Feedback";
import Heritage from "./pages/Heritage"; // ✅ Heritage page with map feature
import Thanjavur360 from "./pages/Thanjavur360"; // ✅ 360 View & Manuscript Module

function App() {
  return (
    <Router>
      {/* Global Pattern Background */}
      <div className="min-h-screen bg-heritage-pattern bg-repeat bg-fixed bg-150 text-parchment font-serif flex flex-col justify-between">
        <Navbar />
        <div className="pt-[96px] flex-grow w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/heritage" element={<Heritage />} /> {/* ✅ Heritage with Map */}
            <Route path="/thanjavur-360" element={<Thanjavur360 />} /> {/* ✅ 360° Temple & Manuscripts */}
            <Route path="/upload" element={<Upload />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/feedback" element={<Feedback />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
