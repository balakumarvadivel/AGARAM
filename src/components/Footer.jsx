import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="py-4 mt-6 bg-black/80 backdrop-blur-md text-white border-t border-yellow-500/20 font-serif">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs sm:text-sm">
        
        {/* About Section */}
        <div>
          <h3 className="font-bold text-base mb-1.5 text-yellow-500">About AGARAM</h3>
          <p className="text-gray-300 leading-relaxed text-xs mb-2">
            Preserving heritage manuscripts through AI-powered storytelling and making ancient cultural wisdom accessible to all.
          </p>
          <div className="mt-1 font-sans text-xs">
            <Link to="/feedback" className="text-yellow-500 hover:text-yellow-400 font-bold underline transition-colors">
              Share Your Feedback
            </Link>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-bold text-base mb-1.5 text-yellow-500">Quick Links</h3>
          <ul className="space-y-1 text-xs text-gray-300 font-sans">
            <li><Link to="/" className="hover:text-yellow-500 transition-colors">Home</Link></li>
            <li><Link to="/heritage" className="hover:text-yellow-500 transition-colors">Heritage Gallery</Link></li>
            <li><Link to="/upload" className="hover:text-yellow-500 transition-colors">Manuscript Upload</Link></li>
            <li><Link to="/about" className="hover:text-yellow-500 transition-colors">About</Link></li>
          </ul>
        </div>

        {/* Team Members */}
        <div>
          <h3 className="font-bold text-base mb-1.5 text-yellow-500">Team Members</h3>
          <ul className="space-y-0.5 text-xs text-yellow-500 font-sans font-medium">
            <li>Balakumar V</li>
            <li>Shobika P</li>
            <li>Vasantharaj M</li>
            <li>Selvasobika M</li>
          </ul>
        </div>

        {/* Connect & Feedback */}
        <div>
          <h3 className="font-bold text-base mb-1.5 text-yellow-500">Connect</h3>
          <ul className="space-y-1 text-xs text-gray-300 font-sans">
            <li><Link to="/contact" className="hover:text-yellow-500 transition-colors">Contact Us</Link></li>
            <li><a href="#" className="hover:text-yellow-500 transition-colors">Research Archives</a></li>
            <li><a href="#" className="hover:text-yellow-500 transition-colors">Documentation</a></li>
          </ul>
        </div>

      </div>

      <div className="mt-4 border-t border-stone-800 pt-2 text-center text-xs text-gray-400 font-sans">
        &copy; 2026 AGARAM. All Rights Reserved.
      </div>
    </footer>
  );
}
