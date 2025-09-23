// src/pages/Heritage.jsx
import React from "react";

// Import manuscript images (img11 - img32)
import manuscript1 from "../assets/img11.jpg";
import manuscript2 from "../assets/img12.jpg";
import manuscript3 from "../assets/img13.jpg";
import manuscript4 from "../assets/img14.jpg";
import manuscript5 from "../assets/img15.jpg";
import manuscript6 from "../assets/img16.jpg";
import manuscript7 from "../assets/img17.jpg";
import manuscript8 from "../assets/img18.jpg";
import manuscript9 from "../assets/img19.jpg";
import manuscript10 from "../assets/img20.jpg";
import manuscript11 from "../assets/img21.jpg";
import manuscript12 from "../assets/img22.jpg";
import manuscript13 from "../assets/img23.jpg";
import manuscript14 from "../assets/img24.jpg";
import manuscript15 from "../assets/img25.jpg";
import manuscript16 from "../assets/img26.jpg";
import manuscript17 from "../assets/img27.jpg";
import manuscript18 from "../assets/img28.jpg";
import manuscript19 from "../assets/img29.jpg";
import manuscript20 from "../assets/img30.jpg";
import manuscript21 from "../assets/img31.jpg";
import topImage from "../assets/img32.jpg"; // Top image

const heritageData = [
  {
    title: "Ancient Manuscript of Vedas",
    place: "Tamil Nadu, India",
    description:
      "This manuscript contains ancient Vedic hymns written on palm leaves, preserved for centuries.",
    img: manuscript1,
  },
  {
    title: "Medieval Temple Records",
    place: "Kerala, India",
    description:
      "Temple manuscripts documenting rituals, land grants, and cultural activities during medieval times.",
    img: manuscript2,
  },
  {
    title: "Sanskrit Literature Collection",
    place: "Karnataka, India",
    description:
      "A rich collection of classical Sanskrit literature preserved in palm-leaf format.",
    img: manuscript3,
  },
  {
    title: "Ancient Trade Records",
    place: "Maharashtra, India",
    description:
      "Manuscripts detailing trade activities, taxes, and maritime trade from ancient times.",
    img: manuscript4,
  },
  {
    title: "Royal Court Chronicles",
    place: "Andhra Pradesh, India",
    description:
      "Records of royal decrees, court proceedings, and cultural life during dynastic rule.",
    img: manuscript5,
  },
  {
    title: "Philosophical Writings",
    place: "Odisha, India",
    description:
      "Palm-leaf manuscripts containing Advaita Vedanta and other philosophical discussions.",
    img: manuscript6,
  },
  {
    title: "Medical Knowledge in Ayurveda",
    place: "Rajasthan, India",
    description:
      "Detailed manuscripts on Ayurveda, medicinal herbs, and treatments.",
    img: manuscript7,
  },
  {
    title: "Buddhist Texts",
    place: "Bihar, India",
    description:
      "Ancient Buddhist manuscripts recording sermons and teachings.",
    img: manuscript8,
  },
  {
    title: "Jain Palm Leaf Texts",
    place: "Gujarat, India",
    description:
      "Manuscripts preserving Jain philosophy and historical accounts.",
    img: manuscript9,
  },
  {
    title: "Music & Performing Arts",
    place: "West Bengal, India",
    description:
      "Palm-leaf notes on Indian classical music and performing traditions.",
    img: manuscript10,
  },
  {
    title: "Mathematical Manuscripts",
    place: "Uttar Pradesh, India",
    description:
      "Records of ancient Indian mathematical discoveries and theories.",
    img: manuscript11,
  },
  {
    title: "Astronomical Texts",
    place: "Madhya Pradesh, India",
    description:
      "Manuscripts discussing astronomy, planetary motion, and calendars.",
    img: manuscript12,
  },
  {
    title: "Folk Tales & Epics",
    place: "Assam, India",
    description:
      "Regional folklore and epic poetry preserved in palm-leaf form.",
    img: manuscript13,
  },
  {
    title: "Maritime Navigation Records",
    place: "Goa, India",
    description:
      "Details of maritime routes and navigation techniques used by traders.",
    img: manuscript14,
  },
  {
    title: "Agricultural Records",
    place: "Punjab, India",
    description:
      "Documentation of ancient irrigation methods, crops, and harvest cycles.",
    img: manuscript15,
  },
  {
    title: "Political Treatises",
    place: "Delhi, India",
    description:
      "Manuscripts on governance, administration, and diplomacy.",
    img: manuscript16,
  },
  {
    title: "Drama & Poetry",
    place: "Haryana, India",
    description:
      "Classical drama scripts and poetry preserved for generations.",
    img: manuscript17,
  },
  {
    title: "Regional Dialect Texts",
    place: "Jharkhand, India",
    description:
      "Rare manuscripts in local dialects preserving oral traditions.",
    img: manuscript18,
  },
  {
    title: "Sacred Hymns",
    place: "Chhattisgarh, India",
    description:
      "Palm-leaf records of devotional songs and temple chants.",
    img: manuscript19,
  },
  {
    title: "Travel & Geography Records",
    place: "Himachal Pradesh, India",
    description:
      "Manuscripts detailing routes, landscapes, and geographical studies.",
    img: manuscript20,
  },
  {
    title: "Ancient Weaponry Records",
    place: "Nagaland, India",
    description:
      "Rare palm-leaf manuscripts describing ancient weapon crafting and warfare strategies.",
    img: manuscript21,
  },
];

export default function Heritage() {
  return (
    <section className="bg-black/10 min-h-screen flex flex-col">

      {/* Top Image */}
      <div className="w-full h-96 md:h-[500px] overflow-hidden mb-12">
        <img
          src={topImage}
          alt="Heritage Top"
          className="w-full h-full object-cover rounded-xl shadow-lg"
        />
      </div>

      <h1 className="text-4xl md:text-5xl font-bold mb-12 text-center text-heritageGold animate-fadeIn px-6">
        Heritage Manuscripts & Their Places
      </h1>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto px-6 flex-1">
        {heritageData.map((item, i) => (
          <div
            key={i}
            className="bg-black/40 rounded-xl shadow-lg overflow-hidden hover:scale-105 transition-transform duration-500 animate-fadeIn"
            style={{ animationDelay: `${i * 200}ms` }}
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h2 className="text-2xl font-bold text-heritageGold mb-2">
                {item.title}
              </h2>
              <h3 className="text-md font-semibold text-[#FFD700] mb-4">
                {item.place}
              </h3>
              <p className="text-gray-100 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Quote Section */}
      <div className="max-w-3xl mx-auto my-16 px-6 text-center">
        <p className="text-xl md:text-2xl italic text-gray-200">
          "Great nations write their autobiographies in three manuscripts - the book of their deeds,
          the book of their words and the book of their art." 
        </p>
        <span className="block mt-4 text-lg font-semibold text-heritageGold">
          - John Ruskin
        </span>
      </div>

      {/* Footer */}
      <footer className="mt-auto py-10 bg-black/30 backdrop-blur-md text-parchment">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* About */}
          <div>
            <h3 className="font-bold text-lg mb-2 text-yellow-400">Neural Nexus</h3>
            <p className="text-sm leading-relaxed mb-2">
              Preserving heritage manuscripts through AI-powered storytelling
              and immersive cultural exploration.
            </p>
            <p className="text-xs text-gray-300">✨ Bridging the past with the future ✨</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-2 text-yellow-400">Quick Links</h3>
            <ul className="text-sm space-y-1">
              <li><a href="/" className="hover:text-yellow-400">Home</a></li>
              <li><a href="/about" className="hover:text-yellow-400">About</a></li>
              <li><a href="/upload" className="hover:text-yellow-400">Upload</a></li>
              <li><a href="/contact" className="hover:text-yellow-400">Contact</a></li>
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
        <div className="mt-4 border-t border-gray-600 pt-2 text-center text-sm text-gray-200">
          &copy; 2025 Neural Nexus. All Rights Reserved.
        </div>
      </footer>
    </section>
  );
}
