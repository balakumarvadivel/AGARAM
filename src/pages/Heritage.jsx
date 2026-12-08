// src/pages/Heritage.jsx
import React, { useState, useEffect } from "react";
import {
  FaSearch,
  FaMapMarkerAlt,
  FaTimes,
  FaBookOpen,
  FaLandmark,
  FaGlobeAsia,
  FaArrowLeft,
  FaChevronLeft,
  FaChevronRight,
  FaExpand
} from "react-icons/fa";
import FestiveCalendarApp from "../components/Festive Calendar/src/App";

// Import Vite glob assets dynamically from src/assets and all subfolders
const allGlobAssets = import.meta.glob("../assets/**/*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
});

// Import specific manuscript & state images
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
import topImage from "../assets/img32.jpg";

import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";
import img5 from "../assets/img5.jpg";
import img6 from "../assets/img6.jpg";
import heroImg from "../assets/hero.jpg";
import patternImg from "../assets/pattern.jpg";
import image1Png from "../assets/image1.png";

// Helper function to format raw filenames into readable human titles (no technical extensions)
const formatFilename = (path) => {
  const filename = path.split("/").pop().replace(/\.[^/.]+$/, "");
  
  const dictionary = {
    // Kerala
    klculture: "Cultural Heritage & Traditions",
    kldance: "Kathakali & Classical Dance",
    kldecorations: "Temple & Festival Decorations",
    kldress: "Traditional Kerala Attire",
    klfarming: "Backwater Agriculture",
    klfestival: "Onam & Temple Festivals",
    klfood: "Traditional Malabar Cuisine",
    klhandcrafts: "Wooden & Metal Handicrafts",
    kljewls: "Traditional Temple Jewelry",
    kllandscape: "Backwaters & Western Ghats",
    klmanuscripts: "Ayurvedic Palmyra Manuscripts",
    klmusic: "Panchavadyam & Drumming",
    klrituals: "Theyyam Sacred Rituals",
    klsports: "Vallam Kali Snake Boat Race",
    klstorytelling: "Koodiyattam Folk Theater",
    "kltemple(1)": "Sacred Temple Architecture",
    kltextiles: "Kasavu Handloom Weaving",
    kltribal: "Nilgiri Tribal Traditions",

    // Maharashtra
    mhdance: "Lavani Folk Dance & Music",
    mhdecoration: "Rangoli & Festival Decorations",
    mhfestival: "Ganesh Chaturthi Festivities",
    mhfood: "Maharashtrian Traditional Cuisine",
    mhhandcrafr: "Kolhapuri Handicrafts & Pottery",
    mhjewel: "Peshwai Thushi & Kolhapuri Saaj",
    mhlandscape: "Sahyadri Forts & Coastline",
    mhlangiage: "Modi Script Royal Chronicles",
    mhlifestyle: "Traditional Wada Architecture",
    mhmusic: "Povada & Natya Sangeet",
    mhreligious: "Vithoba & Jyotirlinga Temples",
    mhsportsd: "Mallakhamb Traditional Sports",
    mhteple: "Ajanta & Ellora Cave Sculptures",
    mhtextiles: "Paithani Silk & Zari Weaving",
    mhtradition: "Maratha Royal Heritage",
    mhtraditiona: "Chhatrapati Shivaji Era Forts",
    mhtribal: "Warli Tribal Wall Painting",

    // Dadra and Nagar Haveli and Daman and Diu
    ddarchietecture: "Diu Fort Coastal Defense",
    dddance: "Tarpa & Mando Folk Dance",
    ddfestival: "Coastal Beach Festivals",
    ddfishing: "Maritime Fishing Heritage",
    ddfolk: "Folk Song Traditions",
    ddfolksymbols: "Tribal Symbols & Carvings",
    ddfood: "Seafood & Coastal Fusion Cuisine",
    ddhandcrafts: "Sea Shell & Bamboo Craftsmanship",
    ddjewelarry: "Traditional Tribal Jewelry",
    ddlandscape: "Arabian Sea Coastline",
    ddlanguage: "Portuguese & Gujarati Historical Logs",
    ddmusic: "Instrumental Folk Music",
    ddreligious: "St. Paul Church Architecture",
    ddrituals: "Coastal Ancestral Rituals",
    ddsports: "Traditional Beach Sports",
    ddtextiles: "Handloom Weaving & Embroidery",
    ddtraditionalcomstume: "Traditional Coastal Attire",
    ddtribal: "Warli & Dhodia Tribal Heritage",
  };

  if (dictionary[filename]) return dictionary[filename];

  return filename
    .replace(/[-_]/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

// Image Cultural Description Generator (Provides 1-3 sentences per specific image)
const getImageCulturalDescription = (stateName, itemTitle, itemPath = "") => {
  const titleLower = (itemTitle + " " + itemPath).toLowerCase();
  const sName = stateName.toLowerCase();
  
  // GUJARAT SPECIFIC
  if (sName.includes("gujarat") || titleLower.includes("gu ")) {
    if (titleLower.includes("architect") || titleLower.includes("gu architecture")) {
      return {
        title: "Solanki & Indo-Islamic Stepwell Architecture",
        desc: "Gujarat's architectural heritage features intricately carved stepwells like Rani ki Vav, the Sun Temple of Modhera, and delicate stone lattice jali work of Ahmedabad."
      };
    }
    if (titleLower.includes("dance") || titleLower.includes("gu dance")) {
      return {
        title: "Garba & Dandiya Raas Folk Dance",
        desc: "Garba is Gujarat's exuberant devotional folk dance performed in concentric circles around a sacred lamp during the nine nights of Navratri."
      };
    }
    if (titleLower.includes("folk art") || titleLower.includes("gu folk art")) {
      return {
        title: "Pithora & Rogan Traditional Painting",
        desc: "Ancestral Gujarati folk arts including sacred Pithora wall murals of the Rathwa tribe and rare castor oil Rogan fabric painting preserved in Kutch."
      };
    }
    if (titleLower.includes("belief") || titleLower.includes("gu folk beliefs")) {
      return {
        title: "Devotional Beliefs & Pilgrim Shrines",
        desc: "Vibrant spiritual traditions honoring Jain Tirthankaras at Girnar and Palitana, alongside sacred coastal pilgrim centers like Somnath and Dwarka."
      };
    }
    if (titleLower.includes("landscape") || titleLower.includes("gu landscape")) {
      return {
        title: "Great Rann of Kutch Salt Desert",
        desc: "The Great Rann of Kutch presents an expansive salt marsh landscape that transforms into a brilliant white moonlit wilderness during the winter festival."
      };
    }
    if (titleLower.includes("occupation") || titleLower.includes("gu occupation")) {
      return {
        title: "Traditional Maritime & Craft Guilds",
        desc: "Historic artisan communities engaged in bronze casting, bandhani tie-dyeing, shell work, and maritime trade along the Kathiawar coast."
      };
    }
    if (titleLower.includes("sport") || titleLower.includes("gu sport")) {
      return {
        title: "Uttarayan Kite Flying Heritage",
        desc: "The international kite festival turns Gujarat's skies into a colorful spectacle of flying kites, celebrating the arrival of spring."
      };
    }
    if (titleLower.includes("tradition") || titleLower.includes("gu traditions") || titleLower.includes("gu traditional")) {
      return {
        title: "Princely Customs & Ceremonial Heritage",
        desc: "Centuries-old customs of Saurashtra's princely courts, celebrated with traditional music, royal processions, and community assemblies."
      };
    }
    if (titleLower.includes("tribal") || titleLower.includes("gu tribal")) {
      return {
        title: "Rathwa & Rabari Tribal Customs",
        desc: "Indigenous tribal heritage of the Rabari, Siddi, and Rathwa communities, renowned for mirror-work embroidery and nomadic lifestyle."
      };
    }
    if (titleLower.includes("costume") || titleLower.includes("gu costume")) {
      return {
        title: "Kediyu & Chaniya Choli Attire",
        desc: "Traditional Gujarati attire featuring pleats, vibrant mirror-work embroidery, bandhani prints, and silver ornaments."
      };
    }
    if (titleLower.includes("festival") || titleLower.includes("gu festival")) {
      return {
        title: "Navratri & Bhavnath Temple Fairs",
        desc: "Gujarat's festive calendar is filled with colorful temple fairs, energetic raas dances, and spiritual assemblies held at sacred hilltops."
      };
    }
    if (titleLower.includes("food") || titleLower.includes("gu food")) {
      return {
        title: "Traditional Gujarati Vegetarian Thali",
        desc: "A famous vegetarian culinary spread combining sweet, spicy, and savory flavors like Dhokla, Khandvi, and Thepla served with Gujarati kadhi."
      };
    }
    if (titleLower.includes("handicraft") || titleLower.includes("gu handicrafts")) {
      return {
        title: "Sankheda Lacquerware & Woodcraft",
        desc: "Handcrafted lacquer wooden furniture from Sankheda, clay terracotta art, and intricate brassware preserved by heritage artisans."
      };
    }
    if (titleLower.includes("jewel") || titleLower.includes("gu jewellery")) {
      return {
        title: "Kutchi Silver & Kundan Ornaments",
        desc: "Heavy silver jewelry crafted by Kutchi silversmiths, featuring tribal chokers, anklets, and intricate Kundan temple ornaments."
      };
    }
    if (titleLower.includes("music") || titleLower.includes("gu music")) {
      return {
        title: "Dayro & Sugam Sangeet Folk Music",
        desc: "Spiritual Dayro folk gatherings and Sugam Sangeet recitals featuring instruments like the Manjira, Jhori, and Shehnai."
      };
    }
    if (titleLower.includes("textile") || titleLower.includes("gu textile")) {
      return {
        title: "Patola Silk & Bandhani Tie-Dye",
        desc: "Patan Patola double-ikat silk sarees woven with surgical precision, alongside vibrant Bandhani tie-dye textiles of Jamnagar."
      };
    }
    if (titleLower.includes("literature") || titleLower.includes("gulanguage")) {
      return {
        title: "Gujarati Literary & Manuscript Heritage",
        desc: "Rich literary traditions spanning Narsi Mehta's devotional bhajans, Jain granthas, and modern Gujarati poetry."
      };
    }
  }

  // TAMIL NADU SPECIFIC
  if (sName.includes("tamil") || titleLower.includes("tn ")) {
    if (titleLower.includes("dance") || titleLower.includes("tn dance")) {
      return {
        title: "Bharatanatyam Classical Dance",
        desc: "Bharatanatyam is Tamil Nadu's ancient classical dance form, distinguished by precise footwork, expressive facial abhinaya, and geometric body postures."
      };
    }
    if (titleLower.includes("music") || titleLower.includes("tn music")) {
      return {
        title: "Carnatic Vocal & Nadaswaram Ensemble",
        desc: "The pinnacle of classical South Indian music, featuring complex Raga improvisations, Nadaswaram temple horns, and Tavil percussion."
      };
    }
    if (titleLower.includes("architect") || titleLower.includes("tn architecture")) {
      return {
        title: "Dravidian Gopuram Temple Towers",
        desc: "Soaring temple towers (Gopurams) adorned with thousands of painted stucco sculptures, exemplified by Madurai Meenakshi and Thanjavur Brihadisvara temples."
      };
    }
    if (titleLower.includes("tradition") || titleLower.includes("tn culutural") || titleLower.includes("tn traditional")) {
      return {
        title: "Chola Bronzes & Temple Rituals",
        desc: "Sacred traditions preserving lost-wax Chola bronze casting, Vedic temple chanting, and grand chariot festivals (Rathotsavam)."
      };
    }
    if (titleLower.includes("dress") || titleLower.includes("tn dress")) {
      return {
        title: "Kanchipuram Silk & Veshti Attire",
        desc: "Lustrous handwoven Kanchipuram silk sarees with pure gold Zari borders, worn alongside traditional white silk Veshti dhotis."
      };
    }
    if (titleLower.includes("festival") || titleLower.includes("tn festival")) {
      return {
        title: "Pongal Harvest Festival",
        desc: "Pongal is Tamil Nadu's four-day harvest festival celebrating the Sun God, featuring boiling milk pots, kolam floor art, and bull-taming traditions."
      };
    }
    if (titleLower.includes("folk art") || titleLower.includes("tn folk arts")) {
      return {
        title: "Karakattam & Therukoothu Street Theater",
        desc: "Vibrant folk performances including balancing brass pots on heads (Karakattam) and street theater epics (Therukoothu)."
      };
    }
    if (titleLower.includes("belief") || titleLower.includes("tn folk beliefs")) {
      return {
        title: "Ayyanar Terracotta Shrines",
        desc: "Sacred grove shrines dedicated to guardian deity Ayyanar, guarded by giant painted terracotta horses and spears."
      };
    }
    if (titleLower.includes("food") || titleLower.includes("tn food")) {
      return {
        title: "Authentic Tamil Culinary Feast",
        desc: "Authentic Tamil cuisine featuring fermented rice Dosa, Idli, Sambar, Chettinad spiced curries, and aromatic Filter Coffee."
      };
    }
    if (titleLower.includes("handicraft") || titleLower.includes("tn handicrafts")) {
      return {
        title: "Tanjore Gold Paintings & Woodcraft",
        desc: "Exquisite Tanjore gold leaf panel paintings decorated with semi-precious stones, alongside temple wooden chariots."
      };
    }
    if (titleLower.includes("jewel") || titleLower.includes("tn jewellery")) {
      return {
        title: "Temple Gold & Kemp Ornaments",
        desc: "Traditional South Indian temple jewelry encrusted with ruby Kemp stones, mango-shaped necklaces (Manga Malai), and coin chains."
      };
    }
    if (titleLower.includes("landscape") || titleLower.includes("tn landscape")) {
      return {
        title: "Coromandel Coast & Nilgiri Hills",
        desc: "From the sun-drenched beaches of Mamallapuram to the mist-covered tea gardens of the Nilgiri mountains."
      };
    }
    if (titleLower.includes("literature") || titleLower.includes("tn language")) {
      return {
        title: "Sangam Literature & Thirukkural",
        desc: "Over two thousand years of classical Tamil literary heritage, from ancient Sangam poetry to Thiruvalluvar's ethical Thirukkural."
      };
    }
    if (titleLower.includes("occupation") || titleLower.includes("tn occupation")) {
      return {
        title: "Weaving & Bronze Metallurgy Guilds",
        desc: "Generations of master weavers, stone sculptors, and bronze casters maintaining Chola period craft guilds."
      };
    }
    if (titleLower.includes("textile") || titleLower.includes("tn textile")) {
      return {
        title: "Kanchipuram & Sungudi Weaving",
        desc: "Masterly handloom silk and Sungudi cotton weaving traditions preserved by hereditary weaver communities."
      };
    }
    if (titleLower.includes("sport") || titleLower.includes("tn traditional sport")) {
      return {
        title: "Silambam & Jallikattu Heritage",
        desc: "Traditional Tamil sports including ancient Silambam bamboo staff martial arts and the historic Jallikattu bull-taming festival."
      };
    }
    if (titleLower.includes("tribal") || titleLower.includes("tn tribal")) {
      return {
        title: "Toda & Kota Hill Tribal Heritage",
        desc: "Indigenous Toda tribe heritage of the Nilgiris, famous for distinct barrel-shaped huts and red-and-black embroidered shawls."
      };
    }
  }

  // JAMMU AND KASHMIR SPECIFIC
  if (sName.includes("jammu") || sName.includes("kashmir") || titleLower.includes("jk ")) {
    if (titleLower.includes("dance") || titleLower.includes("jk dance")) {
      return {
        title: "Rouf & Kud Mountain Folk Dance",
        desc: "Rouf is Kashmir's graceful folk dance performed by women during Spring, while Kud is a rhythmic mountain dance of Jammu."
      };
    }
    if (titleLower.includes("festival") || titleLower.includes("jk festival")) {
      return {
        title: "Srinagar Tulip & Shikara Festivals",
        desc: "Vibrant celebrations including Srinagar's spring Tulip festival, Shikara boat parades on Dal Lake, and Jammu temple fairs."
      };
    }
    if (titleLower.includes("folk art") || titleLower.includes("jk folk arts")) {
      return {
        title: "Papier-Mâché & Walnut Wood Carving",
        desc: "Intricate Kashmiri Papier-Mâché decorative items painted with gold dust, alongside relief carved walnut wood furniture."
      };
    }
    if (titleLower.includes("belief") || titleLower.includes("jk folk belief")) {
      return {
        title: "Sufi & Kashmiri Shaivism Traditions",
        desc: "Harmonious spiritual synthesis of Kashmir Shaivism philosophy, Sufi shrines (Rishi order), and sacred mountain springs."
      };
    }
    if (titleLower.includes("food") || titleLower.includes("jk food")) {
      return {
        title: "Wazwan Royal Banquet & Kahwa",
        desc: "Wazwan is Kashmir's legendary 36-course royal banquet prepared by Master Chefs (Vastas), served with aromatic saffron Kahwa tea."
      };
    }
    if (titleLower.includes("handicraft") || titleLower.includes("jk handicrafts")) {
      return {
        title: "Pashmina Shawls & Kani Weaving",
        desc: "World-famous handspun Pashmina shawls woven from fine Changthangi goat wool, featuring delicate Kani needlework."
      };
    }
    if (titleLower.includes("landscape") || titleLower.includes("jk landscape")) {
      return {
        title: "Dal Lake & Alpine Himalayan Valleys",
        desc: "Breathtaking landscapes of snow-capped Himalayan peaks, Dal Lake houseboats, chinar trees, and saffron fields of Pampore."
      };
    }
    if (titleLower.includes("literature") || titleLower.includes("jk language")) {
      return {
        title: "Sharada Script & Sufi Poetry",
        desc: "Ancient Sharada script manuscripts, Rajatarangini chronicles, and mystical Sufi poetry of Lal Ded and Nund Rishi."
      };
    }
    if (titleLower.includes("music") || titleLower.includes("jk music")) {
      return {
        title: "Santoor & Sufiyana Kalam Recitals",
        desc: "Sufiyana Kalam classical music performed on the 100-stringed Santoor, Sehtar, and Kashmiri Rabab."
      };
    }
    if (titleLower.includes("occupation") || titleLower.includes("jk occupation")) {
      return {
        title: "Saffron Farming & Houseboat Crafting",
        desc: "Generations of saffron cultivators, cedar houseboat craftsmen, and carpet weavers of the Kashmir valley."
      };
    }
    if (titleLower.includes("sport") || titleLower.includes("jk sport")) {
      return {
        title: "Gulmarg Winter & Mountain Sports",
        desc: "Winter sports in Gulmarg alongside traditional mountain archery and polo played in high-altitude valleys."
      };
    }
    if (titleLower.includes("textile") || titleLower.includes("jk textiles")) {
      return {
        title: "Kashmiri Silk & Sozni Embroidery",
        desc: "Rich silk tapestries adorned with fine needlework Sozni embroidery depicting Paisley (Kalka) motifs and chinar leaves."
      };
    }
    if (titleLower.includes("tradition") || titleLower.includes("jk traditional")) {
      return {
        title: "Floating Market & Pastoral Herding",
        desc: "Unique dawn floating vegetable markets on Dal Lake and seasonal Bakarwal tribal livestock migrations across passes."
      };
    }
    if (titleLower.includes("tribal") || titleLower.includes("jk tribal")) {
      return {
        title: "Gaddi & Bakarwal Nomadic Culture",
        desc: "High-altitude pastoral nomad traditions of the Gaddi and Bakarwal tribes, dressed in thick woolen pherans and silver jewelry."
      };
    }
    if (titleLower.includes("architect") || titleLower.includes("jk architecture")) {
      return {
        title: "Himalayan Timber Shrine Architecture",
        desc: "Unique Himalayan timber shrine architecture with tiered pagoda roofs, alongside historic Mughal gardens (Shalimar & Nishat)."
      };
    }
    if (titleLower.includes("dress") || titleLower.includes("jk dress")) {
      return {
        title: "Pheran Gowns & Kasaba Headgear",
        desc: "Traditional Kashmiri Pheran woolen gowns embroidered with Tilla gold thread, worn with silver-beaded Kasaba headgear."
      };
    }
    if (titleLower.includes("jewel") || titleLower.includes("jk jewells")) {
      return {
        title: "Traditional Dejhoor Gold Ornaments",
        desc: "Traditional Kashmiri gold Dejhoor ear ornaments worn by brides as symbols of marital harmony."
      };
    }
  }

  // KARNATAKA SPECIFIC
  if (sName.includes("karnataka") || titleLower.includes("ka ")) {
    if (titleLower.includes("architect") || titleLower.includes("ka architecture")) {
      return {
        title: "Hoysala & Vijayanagara Stone Temples",
        desc: "Architectural wonders featuring star-shaped Hoysala stone temples of Belur-Halebidu and colossal monuments of Hampi."
      };
    }
    if (titleLower.includes("costume") || titleLower.includes("ka costume")) {
      return {
        title: "Mysore Silk Saree & Mysore Peta",
        desc: "Lustrous Mysore silk sarees woven with gold Zari, traditional Ilkal sarees with Kasuti embroidery, and Mysore Peta turbans."
      };
    }
    if (titleLower.includes("landscape") || titleLower.includes("ka cultural landscapes")) {
      return {
        title: "Coorg Coffee Estates & Western Ghats",
        desc: "Lush green landscapes of Coorg (Kodagu) coffee estates, Jog waterfalls, and mist-covered Western Ghats rainforests."
      };
    }
    if (titleLower.includes("tradition") || titleLower.includes("ka cultural traditions")) {
      return {
        title: "Mysore Dasara Royal Procession",
        desc: "The grand 400-year-old Mysore Dasara festival, featuring illuminated Mysore Palace and the royal Jumboo Savari elephant procession."
      };
    }
    if (titleLower.includes("dance") || titleLower.includes("ka dance")) {
      return {
        title: "Yakshagana Dance Drama",
        desc: "Yakshagana is Karnataka's theatrical dance-drama combining elaborate makeup, towering headgear, loud percussion, and mythological dialogues."
      };
    }
    if (titleLower.includes("festival") || titleLower.includes("ka festival")) {
      return {
        title: "Bengaluru Karaga & Ugadi Celebrations",
        desc: "Vibrant festivals including Bengaluru's ancient Karaga night procession and Ugadi New Year celebrations with neem-jaggery offerings."
      };
    }
    if (titleLower.includes("folk art") || titleLower.includes("ka folk arts")) {
      return {
        title: "Dollu Kunitha & Togalu Shadow Puppetry",
        desc: "High-energy Dollu Kunitha drum dances alongside ancient Togalu Gombeyaata leather shadow puppet theater."
      };
    }
    if (titleLower.includes("belief") || titleLower.includes("ka folk beliefs")) {
      return {
        title: "Buta Kola & Sacred Serpent Worship",
        desc: "Buta Kola spirit worship rituals of coastal Tulu Nadu, alongside Nagamandala serpent deity worship."
      };
    }
    if (titleLower.includes("food") || titleLower.includes("ka food")) {
      return {
        title: "Udupi Culinary Feast & Bisi Bele Bath",
        desc: "Famed Udupi vegetarian cuisine including Masala Dosa, Bisi Bele Bath, Neer Dosa, and aromatic Filter Coffee."
      };
    }
    if (titleLower.includes("handicraft") || titleLower.includes("ka handicrafts")) {
      return {
        title: "Channapatna Wooden Toys & Sandalwood Art",
        desc: "GI-tagged lacquerware Channapatna wooden toys, Mysore rosewood inlay, and fragrant sandalwood carvings."
      };
    }
    if (titleLower.includes("jewel") || titleLower.includes("ka jewellery")) {
      return {
        title: "Kannada Laxmi Sara Gold Jewelry",
        desc: "Traditional Kannada gold jewelry featuring Laxmi Sara coin necklaces, Addigai chokers, and temple hair ornaments."
      };
    }
    if (titleLower.includes("literature") || titleLower.includes("ka language")) {
      return {
        title: "Kannada Epics & Vachana Sahitya",
        desc: "Over two millennia of rich Kannada literature, from Adikavi Pampa to the egalitarian 12th-century Vachanas of Basavanna."
      };
    }
    if (titleLower.includes("music") || titleLower.includes("ka music")) {
      return {
        title: "Carnatic Music & Gamaka Recitals",
        desc: "Purandara Dasa's foundational Carnatic music compositions alongside traditional Gamaka story singing."
      };
    }
    if (titleLower.includes("occupation") || titleLower.includes("ka occupation")) {
      return {
        title: "Silk Sericulture & Spice Harvest",
        desc: "Sericulture silk worm farming in Ramanagara, cardamom and pepper harvesting in Malnad."
      };
    }
    if (titleLower.includes("sport") || titleLower.includes("ka sport")) {
      return {
        title: "Kambala Buffalo Paddy Racing",
        desc: "Kambala is the thrill-filled traditional muddy paddy field buffalo race celebrated across coastal Dakshina Kannada."
      };
    }
    if (titleLower.includes("textile") || titleLower.includes("ka textile")) {
      return {
        title: "Ilkal Silk & Kasuti Embroidery",
        desc: "Ilkal sarees featuring distinctive red Topeni Lene borders and intricate hand-stitched Kasuti geometrical embroidery."
      };
    }
    if (titleLower.includes("tribal") || titleLower.includes("ka tribal")) {
      return {
        title: "Kodava Martial Heritage & Soliga Customs",
        desc: "Martial heritage of the Kodavas of Coorg dressed in traditional Kupya coats with Peeche daggers, alongside Soliga forest dwellers."
      };
    }
  }

  // KERALA SPECIFIC
  if (sName.includes("kerala")) {
    if (titleLower.includes("dance") || titleLower.includes("kldance")) {
      return {
        title: "Kathakali Classical Dance Drama",
        desc: "Kathakali is Kerala's world-renowned classical dance-drama, famous for its elaborate face painting, magnificent layered costumes, and dramatic hand gestures depicting ancient epics."
      };
    }
    if (titleLower.includes("temple") || titleLower.includes("kltemple")) {
      return {
        title: "Dravidian Temple Architecture",
        desc: "Kerala's sacred temples feature distinct steep gabled roofs, copper tile work, and intricate teak wood carvings constructed according to ancient Vastu Shastra principles."
      };
    }
    if (titleLower.includes("manuscript") || titleLower.includes("klmanuscripts")) {
      return {
        title: "Ayurvedic Palmyra Leaf Manuscripts",
        desc: "Centuries-old palm-leaf folios preserved by Kerala scholars, documenting ancient herbal formulations, Marma therapy, and holistic wellness sciences."
      };
    }
    if (titleLower.includes("festival") || titleLower.includes("klfestival")) {
      return {
        title: "Onam & Grand Temple Celebrations",
        desc: "Celebrated across Kerala, Onam features vibrant floral carpets (Pookkalam), caparisoned elephant parades, and traditional Chenda drum ensembles."
      };
    }
    if (titleLower.includes("food") || titleLower.includes("klfood")) {
      return {
        title: "Traditional Sadya & Malabar Feast",
        desc: "Served on fresh banana leaves, Kerala's Sadya is an elaborate vegetarian feast showcasing coconut, fragrant curry leaves, and coastal heritage recipes."
      };
    }
    if (titleLower.includes("landscape") || titleLower.includes("kllandscape")) {
      return {
        title: "Vembanad Backwaters & Canals",
        desc: "The tranquil backwaters of Kerala form an interconnected network of palm-fringed canals, emerald lagoons, and traditional wooden houseboats."
      };
    }
    if (titleLower.includes("sports") || titleLower.includes("klsports")) {
      return {
        title: "Vallam Kali Snake Boat Racing",
        desc: "Vallam Kali is Kerala's exhilarating autumn water sport, where over one hundred synchronized rowers chant rhythmic boat songs along Punnamada Lake."
      };
    }
    if (titleLower.includes("rituals") || titleLower.includes("klrituals")) {
      return {
        title: "Theyyam Sacred Ritual Arts",
        desc: "Theyyam is a divine ritualistic dance form of North Malabar where performers invoke ancestral deities through intense trance, headgear, and sacred body paint."
      };
    }
    if (titleLower.includes("jewel") || titleLower.includes("kljewls")) {
      return {
        title: "Heritage Nagapadam & Palakka Jewelry",
        desc: "Traditional Kerala gold ornaments handcrafted by master goldsmiths, featuring green glass stones and cobra-hood motifs worn during sacred ceremonies."
      };
    }
    if (titleLower.includes("story") || titleLower.includes("klstorytelling")) {
      return {
        title: "Koodiyattam Sanskrit Theater",
        desc: "Recognized by UNESCO, Koodiyattam is India's ancient Sanskrit theatrical tradition, performed inside temple theaters with stylized facial expressions."
      };
    }
    if (titleLower.includes("craft") || titleLower.includes("klhandcrafts")) {
      return {
        title: "Wooden & Bell-Metal Craftsmanship",
        desc: "Handcrafted wooden chests (Nettur Petti) and Aranmula metal mirrors created using secret alloy techniques passed down through artisan families."
      };
    }
    if (titleLower.includes("textile") || titleLower.includes("kltextiles")) {
      return {
        title: "Kasavu Gold Handloom Weaving",
        desc: "Traditional cream cotton dhotis and sarees woven with pure golden Zari borders by Kerala weaver guilds for auspicious festivals."
      };
    }
    if (titleLower.includes("culture") || titleLower.includes("klculture")) {
      return {
        title: "Classical Living Traditions",
        desc: "Kerala's vibrant living heritage synthesizes ancient spiritual rituals, martial arts (Kalaripayattu), classical music, and harmonious village life."
      };
    }
  }

  // MAHARASHTRA SPECIFIC
  if (sName.includes("maharashtra")) {
    if (titleLower.includes("dance") || titleLower.includes("mhdance")) {
      return {
        title: "Lavani Folk Dance & Music",
        desc: "Lavani is Maharashtra's vibrant folk dance performed to the rhythmic beats of the Dholki, celebrating romance, humor, and historical folklore."
      };
    }
    if (titleLower.includes("festival") || titleLower.includes("mhfestival")) {
      return {
        title: "Ganesh Chaturthi Utsav",
        desc: "Ganesh Chaturthi is Maharashtra's grand community festival, featuring magnificent idol immersion processions, Dhol-Tasha troupes, and devotional songs."
      };
    }
    if (titleLower.includes("landscape") || titleLower.includes("mhlandscape") || titleLower.includes("traditiona")) {
      return {
        title: "Maratha Sahyadri Hill Forts",
        desc: "Perched atop rugged Western Ghats peaks, historic Maratha hill forts stand as enduring monuments of Chhatrapati Shivaji Maharaj's military genius."
      };
    }
    if (titleLower.includes("jewel") || titleLower.includes("mhjewel")) {
      return {
        title: "Peshwai Thushi & Kolhapuri Saaj",
        desc: "Classic Maharashtrian gold ornaments featuring closely woven gold beads, pearl nose rings (Nath), and royal Maratha court styling."
      };
    }
    if (titleLower.includes("temple") || titleLower.includes("mhteple")) {
      return {
        title: "Ajanta & Ellora Cave Sculptures",
        desc: "World Heritage rock-cut sanctuaries carved into basalt cliffs, preserving ancient Buddhist murals, Kailasa temple, and intricate stone carvings."
      };
    }
    if (titleLower.includes("textile") || titleLower.includes("mhtextiles")) {
      return {
        title: "Paithani Silk & Zari Weaving",
        desc: "Handwoven Paithani silk sarees featuring peacock motifs and pure silver-gold tapestry borders crafted in the historic city of Paithan."
      };
    }
    if (titleLower.includes("tribal") || titleLower.includes("mhtribal")) {
      return {
        title: "Warli Tribal Wall Painting",
        desc: "Ancient Warli art utilizes simple geometric shapes painted with white rice paste on ochre walls to depict harvest dances and sacred natural harmony."
      };
    }
    if (titleLower.includes("food") || titleLower.includes("mhfood")) {
      return {
        title: "Traditional Maharashtrian Cuisine",
        desc: "Rich culinary traditions ranging from fiery Kolhapuri rassa and Puran Poli to festive Modaks prepared during sacred ceremonies."
      };
    }
  }

  // DADRA AND NAGAR HAVELI AND DAMAN AND DIU SPECIFIC
  if (sName.includes("dadra") || sName.includes("daman") || sName.includes("diu")) {
    if (titleLower.includes("architect") || titleLower.includes("ddarchietecture")) {
      return {
        title: "Diu Fort Coastal Citadel",
        desc: "Constructed along the Arabian Sea coastline, Diu Fort is a massive 16th-century sea citadel blending Portuguese colonial defense architecture and cannons."
      };
    }
    if (titleLower.includes("dance") || titleLower.includes("dddance")) {
      return {
        title: "Tarpa & Mando Folk Dance",
        desc: "The Tarpa dance of the Dhodia and Warli tribes features dancers holding hands in a coil around a musician playing a wind instrument made from dried gourd."
      };
    }
    if (titleLower.includes("fishing") || titleLower.includes("ddfishing")) {
      return {
        title: "Coastal Fishing & Maritime Heritage",
        desc: "Historic fishing communities along Diu and Daman preserve traditional wooden boat crafting, net weaving, and sea worship rituals."
      };
    }
    if (titleLower.includes("craft") || titleLower.includes("ddhandcrafts") || titleLower.includes("symbol")) {
      return {
        title: "Sea Shell & Bamboo Artistry",
        desc: "Coastal craftsmen transform marine sea shells, bamboo, and coconut husks into decorative art, jewelry, and traditional household items."
      };
    }
    if (titleLower.includes("religi") || titleLower.includes("ddreligious")) {
      return {
        title: "St. Paul Church Architecture",
        desc: "A stunning 17th-century Portuguese baroque church featuring detailed wooden carvings, shell motifs, and gilded altars."
      };
    }
  }

  // DEHRADUN / UTTARAKHAND SPECIFIC
  if (sName.includes("dehradun") || sName.includes("uttarakhand")) {
    return {
      title: "Himalayan Sacred Heritage",
      desc: "Dehradun and the surrounding Garhwal Himalayas are revered as Devbhoomi, featuring ancient Vedic ashrams, alpine pilgrimage routes, and Kumaoni folk arts."
    };
  }

  // GENERAL DEFAULT GENERATOR FOR ANY OTHER STATE / IMAGE
  return {
    title: itemTitle || `${stateName} Cultural Heritage`,
    desc: `${stateName} preserves a rich cultural legacy spanning sacred temple architecture, classical performing arts, traditional attire, and ancestral folklore handed down through generations.`
  };
};

// Dynamically extract ALL images for a given folder search key (NO technical info)
const getFolderImages = (folderKeys, fallbackImages = []) => {
  const extracted = [];
  const searchKeys = Array.isArray(folderKeys) ? folderKeys : [folderKeys];

  for (const path in allGlobAssets) {
    const lowerPath = path.toLowerCase();
    const matchesKey = searchKeys.some((key) => lowerPath.includes(key.toLowerCase()));
    if (matchesKey) {
      extracted.push({
        url: allGlobAssets[path],
        name: formatFilename(path),
        path: path,
      });
    }
  }

  if (extracted.length === 0 && fallbackImages.length > 0) {
    return fallbackImages.map((imgUrl, idx) => ({
      url: imgUrl,
      name: `Cultural Exhibit ${idx + 1}`,
      path: `fallback-${idx}`,
    }));
  }

  return extracted;
};

// Section 1: Existing Manuscript Data
const heritageData = [
  {
    state: "Tamil Nadu",
    title: "Vedic Palm Leaf Hymns",
    category: "Vedic Literature",
    description: "Ancient Tamil palm-leaf manuscripts documenting Grantha and classical Tamil scripts, Chola royal decrees, and Sangam literature.",
    img: manuscript1,
  },
  {
    state: "Kerala",
    title: "Temple Ritual Records & Ayurveda",
    category: "Temple Heritage",
    description: "Rich manuscript archives detailing Koodiyattam, Kathakali, and ancient Ayurvedic medical formulations preserved on Palmyra leaves.",
    img: allGlobAssets["../assets/KERALAM IMAGES/kllandscape.jpg"] || manuscript2,
  },
  {
    state: "Maharashtra",
    title: "Maratha Royal Decrees & Trade Records",
    category: "Royal Chronicles",
    description: "Historic Modi script documents detailing Maratha administration, fort blueprints, and maritime trade routes along the Konkan coast.",
    img: allGlobAssets["../assets/MAHARASTRAIMAGE/mhlandscape.jpg"] || manuscript4,
  },
  {
    state: "Karnataka",
    title: "Classical Sanskrit & Kannada Literature",
    category: "Classical Poetry",
    description: "Centuries-old palm-leaf codices documenting Vijayanagara architectural treatises and Jain philosophical commentaries.",
    img: manuscript3,
  },
  {
    state: "Andhra Pradesh",
    title: "Royal Court Epics & Inscriptions",
    category: "Imperial History",
    description: "Telugu and Sanskrit court records preserved from Kakatiya and Eastern Chalukya dynasties.",
    img: manuscript5,
  },
  {
    state: "Odisha",
    title: "Advaita Philosophy Manuscripts",
    category: "Philosophical Texts",
    description: "Ornate palm-leaf etchings illustrating the Gita Govinda, Panchasakha literature, and temple astrology.",
    img: manuscript6,
  },
  {
    state: "Rajasthan",
    title: "Ayurveda & Fort Chronicles",
    category: "Medicinal & Martial",
    description: "Illuminated Rajasthani manuscripts recording medicinal botanical recipes, royal genealogies, and Rajput miniature art.",
    img: manuscript7,
  },
  {
    state: "Bihar",
    title: "Ancient Buddhist & Nalanda Texts",
    category: "Monastic Scrolls",
    description: "Sacred Birch bark and palm leaf manuscripts preserving Mahayana teachings from the ancient Nalanda University.",
    img: manuscript8,
  },
  {
    state: "Gujarat",
    title: "Jain Kalpasutra Palm Leaf Scriptures",
    category: "Sacred Scriptures",
    description: "Exquisitely gold-lettered Jain manuscripts detailing the lives of Tirthankaras and merchant guild trade agreements.",
    img: manuscript9,
  },
  {
    state: "West Bengal",
    title: "Classical Music & Baul Traditions",
    category: "Music & Performing Arts",
    description: "Historic ragas, musical notation scrolls, and Bengali devotional literature preserved in silk-wrapped folios.",
    img: manuscript10,
  },
  {
    state: "Uttar Pradesh",
    title: "Mathematical & Astronomical Treatises",
    category: "Vedic Science",
    description: "Ancient Sanskrit mathematical computations, zero concepts, and planetary movement charts from Varanasi.",
    img: manuscript11,
  },
  {
    state: "Madhya Pradesh",
    title: "Astronomical & Celestial Calendars",
    category: "Astronomy",
    description: "Cosmological maps and celestial calendars recorded by ancient astronomers at Ujjain.",
    img: manuscript12,
  },
  {
    state: "Assam",
    title: "Sanchipat Folk Epics & Ahom Chronicles",
    category: "Folklore & Epics",
    description: "Buranjis written on the bark of the Sanchi tree detailing Ahom kingdom chronicles and Borgeet songs.",
    img: manuscript13,
  },
  {
    state: "Goa",
    title: "Maritime Route Charts & Treatises",
    category: "Maritime Navigation",
    description: "Early maritime logs and herbal medicine treatises documenting Portuguese and Konkani cultural synthesis.",
    img: manuscript14,
  },
  {
    state: "Punjab",
    title: "Ancient Agricultural & Hydrological Records",
    category: "Agrarian Heritage",
    description: "Historic manuscripts documenting Harappan-inspired irrigation systems, seasonal farming, and Punjabi folk tales.",
    img: manuscript15,
  },
  {
    state: "Delhi",
    title: "Diplomatic Governance Treatises",
    category: "Diplomacy & Law",
    description: "Imperial decrees, legal treatises, and architectural blueprints from Delhi Sultanate and Mughal archives.",
    img: manuscript16,
  },
  {
    state: "Haryana",
    title: "Vedic Philosophy & Drama Scripts",
    category: "Drama & Literature",
    description: "Early Sanskrit theatrical scripts and philosophical dialogues attributed to the sacred Saraswati river basin.",
    img: manuscript17,
  },
  {
    state: "Jharkhand",
    title: "Tribal Oral Tradition Codices",
    category: "Tribal Heritage",
    description: "Unique pictographic manuscripts preserving Santhali and Munda ancestral stories and herbal remedies.",
    img: manuscript18,
  },
  {
    state: "Chhattisgarh",
    title: "Devotional Songs & Temple Chants",
    category: "Devotional Arts",
    description: "Palm-leaf folios recording Ramnami traditions, folk ballads, and temple ritual songs of Bastar.",
    img: manuscript19,
  },
  {
    state: "Himachal Pradesh",
    title: "Himalayan Travel & Medicinal Logs",
    category: "Alpine Studies",
    description: "Bark manuscripts recording Himalayan trade routes, medicinal flora of Spiti, and Buddhist thangka notes.",
    img: manuscript20,
  },
  {
    state: "Nagaland",
    title: "Weaponry & Metallurgy Folios",
    category: "Metallurgy & Warfare",
    description: "Ancient manuscripts documenting tribal metallurgy, warrior gear crafting, and oral folklore.",
    img: manuscript21,
  },
  {
    state: "Dadra and Nagar Haveli and Daman and Diu",
    title: "Coastal Architecture & Folk Symbols",
    category: "Coastal Heritage",
    description: "Historic records documenting coastal defense architecture, fishing rituals, and traditional tribal jewelry crafts.",
    img: allGlobAssets["../assets/DADRA AND DUEI/ddlandscape.jpg"] || topImage,
  },
];

// Section 2: Master State List (No technical info shown to user)
const stateMasterList = [
  // --- 28 STATES ---
  {
    id: "kerala",
    name: "Kerala",
    folderKeys: ["keralam", "kl"],
    type: "State",
    coverImg: allGlobAssets["../assets/KERALAM IMAGES/kllandscape.jpg"] || manuscript2,
    description: "Known for its classical arts, temple traditions, Kathakali, backwaters, Ayurveda, and rich literary heritage.",
    fallbacks: [manuscript2, manuscript1, manuscript3]
  },
  {
    id: "maharashtra",
    name: "Maharashtra",
    folderKeys: ["maharastra", "mh"],
    type: "State",
    coverImg: allGlobAssets["../assets/MAHARASTRAIMAGE/mhlandscape.jpg"] || manuscript4,
    description: "Renowned for Maratha heritage, fort architecture, folk traditions, Warli art, Ajanta-Ellora caves, and diverse cultural celebrations.",
    fallbacks: [manuscript4, manuscript5, manuscript6]
  },
  {
    id: "gujarat",
    name: "Gujarat",
    folderKeys: ["gujarat", "gu"],
    type: "State",
    coverImg: allGlobAssets["../assets/Gujarat/gu Architecture.jpg"] || allGlobAssets["../assets/Gujarat/gu Landscape.jpg"] || manuscript9,
    description: "Home to gold-lettered Jain Kalpasutra manuscripts, Garba dance traditions, Rani ki Vav stepwell, and rich textile heritage.",
    fallbacks: [manuscript9]
  },
  {
    id: "tamil_nadu",
    name: "Tamil Nadu",
    folderKeys: ["tamilnadu", "tamil nadu", "tamil", "tn"],
    type: "State",
    coverImg: allGlobAssets["../assets/Tamilnadu/tn architecture.jpg"] || allGlobAssets["../assets/Tamilnadu/tn landscape.jpg"] || manuscript1,
    description: "Land of Dravidian temple architecture, Grantha palm-leaf manuscripts, Bharatanatyam dance, and ancient Sangam literature.",
    fallbacks: [manuscript1]
  },
  {
    id: "karnataka",
    name: "Karnataka",
    folderKeys: ["karnataka", "ka"],
    type: "State",
    coverImg: allGlobAssets["../assets/Karnataka/ka architecture.jpg"] || allGlobAssets["../assets/Karnataka/ka cultural landscapes.jpg"] || manuscript3,
    description: "Home to Vijayanagara imperial architecture, Yakshagana folk theatre, Hoysala stone carvings, and classical Kannada literature.",
    fallbacks: [manuscript3]
  },
  {
    id: "dadra_daman_diu",
    name: "Dadra and Nagar Haveli and Daman and Diu",
    folderKeys: ["dadra and duei", "dadra", "duei", "dd"],
    type: "Union Territory",
    coverImg: allGlobAssets["../assets/DADRA AND DUEI/ddlandscape.jpg"] || topImage,
    description: "Famed for Portuguese-Gujarati coastal heritage, Diu fort architecture, fishing traditions, and vibrant tribal craftsmanship.",
    fallbacks: [topImage, manuscript14, manuscript16]
  },
  {
    id: "dehradun_uttarakhand",
    name: "Dehradun",
    folderKeys: ["dehra and dun", "dehradun", "uttarakhand"],
    type: "State",
    coverImg: heroImg || manuscript20,
    description: "Known for its Himalayan valleys, ancient ashram heritage, Vedic learning centers, and rich Garhwali & Kumaoni traditions.",
    fallbacks: [heroImg, manuscript20, topImage]
  },
  {
    id: "andhra_pradesh",
    name: "Andhra Pradesh",
    folderKeys: ["andhra", "img15"],
    type: "State",
    coverImg: manuscript5,
    description: "Famous for Kuchipudi classical dance, ancient Amaravati Buddhist heritage, Kakatiya dynasty architecture, and rich Carnatic musical traditions.",
    fallbacks: [manuscript5]
  },
  {
    id: "arunachal_pradesh",
    name: "Arunachal Pradesh",
    folderKeys: ["arunachal", "img16"],
    type: "State",
    coverImg: manuscript6,
    description: "Known as the Land of Dawn-Lit Mountains, renowned for Monpa tribal heritage, Tawang Monastery, and vibrant tribal festivals.",
    fallbacks: [manuscript6]
  },
  {
    id: "assam",
    name: "Assam",
    folderKeys: ["assam", "img23"],
    type: "State",
    coverImg: manuscript13,
    description: "Famed for Sanchipat bark manuscripts, Kamakhya temple traditions, Bihu folk dance, and historic Ahom Kingdom Buranjis.",
    fallbacks: [manuscript13]
  },
  {
    id: "bihar",
    name: "Bihar",
    folderKeys: ["bihar", "img18"],
    type: "State",
    coverImg: manuscript8,
    description: "Cradle of ancient Jainism and Buddhism, home to Nalanda University manuscripts, Mahabodhi temple, and Madhubani folk art.",
    fallbacks: [manuscript8]
  },
  {
    id: "chhattisgarh",
    name: "Chhattisgarh",
    folderKeys: ["chhattisgarh", "img29"],
    type: "State",
    coverImg: manuscript19,
    description: "Renowned for Bastar tribal crafts, Ramnami devotional traditions, ancient cave paintings, and vibrant folk music.",
    fallbacks: [manuscript19]
  },
  {
    id: "goa",
    name: "Goa",
    folderKeys: ["goa", "img24"],
    type: "State",
    coverImg: manuscript14,
    description: "Celebrated for its unique fusion of Konkani and Portuguese heritage, historic churches, coastal architecture, and traditional Shigmo festival.",
    fallbacks: [manuscript14]
  },
  {
    id: "haryana",
    name: "Haryana",
    folderKeys: ["haryana", "img27"],
    type: "State",
    coverImg: manuscript17,
    description: "Rooted in ancient Vedic history along the Saraswati river, famous for Swang folk theater and Mahabharata heritage at Kurukshetra.",
    fallbacks: [manuscript17]
  },
  {
    id: "himachal_pradesh",
    name: "Himachal Pradesh",
    folderKeys: ["himachal", "img30"],
    type: "State",
    coverImg: manuscript20,
    description: "Celebrated for Himalayan thangka paintings, Pahari miniature art, wooden temple architecture, and ancient monastic scrolls.",
    fallbacks: [manuscript20]
  },
  {
    id: "jharkhand",
    name: "Jharkhand",
    folderKeys: ["jharkhand", "img28"],
    type: "State",
    coverImg: manuscript18,
    description: "Renowned for ancestral Santhali and Munda tribal folklore, Sohrai pictographic art, and rich forest traditions.",
    fallbacks: [manuscript18]
  },
  {
    id: "madhya_pradesh",
    name: "Madhya Pradesh",
    folderKeys: ["madhya", "img22"],
    type: "State",
    coverImg: manuscript12,
    description: "Famed for ancient astronomical charts from Ujjain, Khajuraho stone sculptures, and Bhimbetka prehistoric rock art.",
    fallbacks: [manuscript12]
  },
  {
    id: "manipur",
    name: "Manipur",
    folderKeys: ["manipur", "img1"],
    type: "State",
    coverImg: img1 || manuscript1,
    description: "Celebrated for Manipuri classical dance, Lai Haraoba festivals, ancient Puya manuscripts, and rich martial arts traditions.",
    fallbacks: [img1, manuscript1]
  },
  {
    id: "meghalaya",
    name: "Meghalaya",
    folderKeys: ["meghalaya", "img3"],
    type: "State",
    coverImg: img3 || manuscript2,
    description: "Famous for Khasi and Garo matrilineal traditions, living root bridges, oral folk legends, and indigenous music.",
    fallbacks: [img3, manuscript2]
  },
  {
    id: "mizoram",
    name: "Mizoram",
    folderKeys: ["mizoram", "img4"],
    type: "State",
    coverImg: img4 || manuscript3,
    description: "Known for Cheraw bamboo dance, vibrant Chapchar Kut festivals, traditional handloom weaving, and tribal folklore.",
    fallbacks: [img4, manuscript3]
  },
  {
    id: "nagaland",
    name: "Nagaland",
    folderKeys: ["nagaland", "img31"],
    type: "State",
    coverImg: manuscript21,
    description: "Famed for Hornbill festival traditions, Naga tribal warrior gear, indigenous wood carving, and rich oral history.",
    fallbacks: [manuscript21]
  },
  {
    id: "odisha",
    name: "Odisha",
    folderKeys: ["odisha", "img16"],
    type: "State",
    coverImg: manuscript6,
    description: "Renowned for Gita Govinda palm-leaf etchings, Odissi classical dance, Jagannath temple heritage, and silver filigree craft.",
    fallbacks: [manuscript6]
  },
  {
    id: "punjab",
    name: "Punjab",
    folderKeys: ["punjab", "img25"],
    type: "State",
    coverImg: manuscript15,
    description: "Celebrated for Bhangra and Giddha folk arts, Golden Temple spiritual heritage, Phulkari embroidery, and agrarian folklore.",
    fallbacks: [manuscript15]
  },
  {
    id: "rajasthan",
    name: "Rajasthan",
    folderKeys: ["rajasthan", "img17"],
    type: "State",
    coverImg: manuscript7,
    description: "Famous for Rajput fort chronicles, miniature court paintings, Kalbelia folk dance, and royal architectural splendor.",
    fallbacks: [manuscript7]
  },
  {
    id: "sikkim",
    name: "Sikkim",
    folderKeys: ["sikkim", "img6"],
    type: "State",
    coverImg: img6 || manuscript8,
    description: "Home to ancient Tibetan Buddhist monasteries, thangka scroll art, Masked Cham dances, and Himalayan heritage.",
    fallbacks: [img6, manuscript8]
  },
  {
    id: "telangana",
    name: "Telangana",
    folderKeys: ["telangana", "img5"],
    type: "State",
    coverImg: img5 || manuscript5,
    description: "Renowned for Kakatiya dynasty monuments, Perini Shivatandavam dance, Pochampally ikat textiles, and Deccani heritage.",
    fallbacks: [img5, manuscript5]
  },
  {
    id: "tripura",
    name: "Tripura",
    folderKeys: ["tripura", "img12"],
    type: "State",
    coverImg: manuscript2,
    description: "Famous for Ujjayanta Palace heritage, Unakoti rock-cut carvings, traditional bamboo craftsmanship, and Tripuri folk arts.",
    fallbacks: [manuscript2]
  },
  {
    id: "uttar_pradesh",
    name: "Uttar Pradesh",
    folderKeys: ["uttar_pradesh", "img21"],
    type: "State",
    coverImg: manuscript11,
    description: "Home to ancient Vedic science treatises, Kathak dance, Varanasi ghat heritage, and Mughal-Ganga-Jamuni culture.",
    fallbacks: [manuscript11]
  },
  {
    id: "uttarakhand",
    name: "Uttarakhand",
    folderKeys: ["uttarakhand", "dehra and dun"],
    type: "State",
    coverImg: heroImg || manuscript20,
    description: "Known as Devbhoomi (Land of Gods), celebrated for Himalayan pilgrimage heritage, Garhwali & Kumaoni folk arts, and Dehradun ashrams.",
    fallbacks: [heroImg, manuscript20]
  },
  {
    id: "west_bengal",
    name: "West Bengal",
    folderKeys: ["west_bengal", "img20"],
    type: "State",
    coverImg: manuscript10,
    description: "Renowned for Rabindra Sangeet, Baul mystical music, Durga Puja craftsmanship, and classical Bengali literary folios.",
    fallbacks: [manuscript10]
  },

  // --- 8 UNION TERRITORIES ---
  {
    id: "jammu_kashmir",
    name: "Jammu and Kashmir",
    folderKeys: ["jammu and kashmir", "jammu", "kashmir", "jk"],
    type: "Union Territory",
    coverImg: allGlobAssets["../assets/Jammu and Kashmir/jk Landscape.jpg"] || topImage,
    description: "Celebrated for Kashmiri Sufi traditions, Pashmina weaving, ancient Sanskrit manuscripts, and Mughal gardens.",
    fallbacks: [topImage]
  },
  {
    id: "andaman_nicobar",
    name: "Andaman and Nicobar Islands",
    folderKeys: ["andaman"],
    type: "Union Territory",
    coverImg: topImage || manuscript1,
    description: "Known for indigenous Sentinelese and Jarawa tribal heritage, maritime history, and historic Cellular Jail.",
    fallbacks: [topImage, manuscript1]
  },
  {
    id: "chandigarh",
    name: "Chandigarh",
    folderKeys: ["chandigarh", "pattern"],
    type: "Union Territory",
    coverImg: patternImg || manuscript2,
    description: "Celebrated for modernist urban architecture designed by Le Corbusier, Rock Garden art, and vibrant Punjabi cultural fusion.",
    fallbacks: [patternImg, manuscript2]
  },
  {
    id: "delhi",
    name: "Delhi",
    folderKeys: ["delhi", "img26"],
    type: "Union Territory",
    coverImg: manuscript16,
    description: "Imperial seat of power featuring Mughal and Sultanate monuments, diplomatic archives, and multi-cultural heritage.",
    fallbacks: [manuscript16]
  },
  {
    id: "ladakh",
    name: "Ladakh",
    folderKeys: ["ladakh", "hero"],
    type: "Union Territory",
    coverImg: heroImg || manuscript20,
    description: "Known as Little Tibet, famed for high-altitude Buddhist monasteries, Hemis festival, and ancient mountain trade logs.",
    fallbacks: [heroImg, manuscript20]
  },
  {
    id: "lakshadweep",
    name: "Lakshadweep",
    folderKeys: ["lakshadweep", "img2"],
    type: "Union Territory",
    coverImg: img2 || manuscript14,
    description: "Renowned for island maritime folklore, Lava dance, coral stone mosque architecture, and oceanic culture.",
    fallbacks: [img2, manuscript14]
  },
  {
    id: "puducherry",
    name: "Puducherry",
    folderKeys: ["puducherry", "image1"],
    type: "Union Territory",
    coverImg: image1Png || manuscript10,
    description: "Famous for French colonial architectural heritage, Sri Aurobindo Ashram spiritual retreat, and Tamil-French synthesis.",
    fallbacks: [image1Png, manuscript10]
  }
];

export default function Heritage() {
  // Search state for Section 1
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedManuscript, setSelectedManuscript] = useState(null);

  // Search & Tab Filter for Section 2
  const [allIndiaQuery, setAllIndiaQuery] = useState("");
  const [activeTab, setActiveTab] = useState("All");

  // OPENED STATE GALLERY VIEW STATE
  const [openedState, setOpenedState] = useState(null);

  // LIGHTBOX / IMAGE DETAIL VIEW MODAL STATE
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Keyboard accessibility
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        if (lightboxIndex !== null) setLightboxIndex(null);
        else if (selectedManuscript !== null) setSelectedManuscript(null);
        else if (openedState !== null) setOpenedState(null);
      }
      if (lightboxIndex !== null && openedState?.images) {
        if (e.key === "ArrowLeft") {
          setLightboxIndex((prev) => (prev > 0 ? prev - 1 : openedState.images.length - 1));
        } else if (e.key === "ArrowRight") {
          setLightboxIndex((prev) => (prev < openedState.images.length - 1 ? prev + 1 : 0));
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, selectedManuscript, openedState]);

  // Open state-specific gallery
  const handleOpenStateGallery = (stateObj) => {
    const folderImages = getFolderImages(stateObj.folderKeys, stateObj.fallbacks);
    setOpenedState({
      ...stateObj,
      images: folderImages,
    });
    setLightboxIndex(null);
    window.scrollTo({ top: 300, behavior: "smooth" });
  };

  // Filter for Section 1
  const filteredData = heritageData.filter(
    (item) =>
      item.state.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Filter for Section 2
  const filteredAllIndiaData = stateMasterList.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(allIndiaQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(allIndiaQuery.toLowerCase());
    const matchesTab = activeTab === "All" || item.type === activeTab;
    return matchesSearch && matchesTab;
  });

  return (
    <section className="bg-black/10 min-h-screen flex flex-col font-serif text-parchment pb-24">
      {/* Hero Banner */}
      <div className="relative w-full h-80 md:h-[420px] overflow-hidden mb-12 shadow-2xl">
        <img
          src={topImage}
          alt="Heritage Header"
          onError={(e) => {
            e.target.src = manuscript1;
          }}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent flex flex-col justify-center items-center text-center px-6">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-yellow-500 tracking-wider drop-shadow-lg mb-3">
            Indian Heritage & Cultural Gallery
          </h1>
          <p className="text-sm sm:text-lg md:text-xl max-w-3xl text-gray-200 font-sans leading-relaxed drop-shadow-md">
            Explore state-wise timeless manuscripts, cultural photo archives, and ancient wisdom preserved across generations.
          </p>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* VIEW CONDITION 1: FULL STATE GALLERY VIEW (When a user clicks a state card) */}
      {/* ========================================================================= */}
      {openedState ? (
        <div className="max-w-7xl mx-auto px-6 w-full animate-fadeIn transition-all">
          
          {/* Back Navigation Bar (No technical folder paths or file details) */}
          <div className="mb-8 flex items-center justify-between bg-stone-900/90 p-4 sm:p-6 rounded-2xl border border-yellow-500/30 backdrop-blur-md shadow-xl">
            <button
              onClick={() => setOpenedState(null)}
              className="inline-flex items-center space-x-2 bg-yellow-500 hover:bg-yellow-600 text-black px-5 py-2.5 rounded-xl font-bold font-sans text-sm transition-all shadow-lg hover:scale-105"
            >
              <FaArrowLeft />
              <span>Back to All States</span>
            </button>

            <span className="text-xs sm:text-sm font-bold text-yellow-400 font-sans tracking-wide uppercase">
              {openedState.name} Heritage Collection
            </span>
          </div>

          {/* State Gallery Header */}
          <div className="bg-stone-900/90 border border-yellow-500/40 rounded-3xl p-6 sm:p-10 mb-10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="flex items-center space-x-2 text-yellow-400 text-xs sm:text-sm font-bold uppercase tracking-widest mb-3 font-sans">
              <FaMapMarkerAlt />
              <span>{openedState.type} Gallery</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white mb-4 tracking-wide">
              {openedState.name}
            </h2>

            <p className="text-gray-200 text-sm sm:text-lg max-w-4xl font-sans leading-relaxed">
              "{openedState.description}"
            </p>
          </div>

          {/* STATE GALLERY IMAGES GRID */}
          {openedState.images && openedState.images.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {openedState.images.map((imgObj, idx) => {
                const info = getImageCulturalDescription(openedState.name, imgObj.name, imgObj.path);

                return (
                  <div
                    key={idx}
                    onClick={() => setLightboxIndex(idx)}
                    className="group relative bg-stone-900 rounded-2xl overflow-hidden shadow-xl border border-yellow-500/20 hover:border-yellow-500/80 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl cursor-pointer flex flex-col"
                  >
                    {/* Gallery Image Display */}
                    <div className="relative w-full h-64 overflow-hidden bg-stone-950">
                      <img
                        src={imgObj.url}
                        alt={info.title}
                        onError={(e) => {
                          e.target.src = topImage;
                        }}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      />

                      {/* Dark Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                      {/* Expand Icon */}
                      <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-md p-2 rounded-full border border-yellow-500/40 text-yellow-400 text-xs opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                        <FaExpand />
                      </div>

                      {/* Image Cultural Title Overlay */}
                      <div className="absolute bottom-0 inset-x-0 p-4 text-left">
                        <h4 className="text-base font-bold text-white tracking-wide group-hover:text-yellow-400 transition-colors drop-shadow-md leading-snug">
                          {info.title}
                        </h4>
                      </div>
                    </div>

                    {/* Card Footer CTA */}
                    <div className="p-3 bg-stone-900 flex items-center justify-between text-xs text-gray-400 font-sans border-t border-stone-800">
                      <span className="text-yellow-400 font-medium">Explore Cultural Details</span>
                      <span className="text-yellow-500 font-bold group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* Empty State */
            <div className="bg-stone-900/80 border border-stone-800 rounded-3xl p-12 text-center max-w-xl mx-auto shadow-xl">
              <h3 className="text-xl font-bold text-white mb-2">Heritage Artifacts Coming Soon</h3>
              <p className="text-gray-400 text-sm font-sans mb-6">
                Additional cultural records for <span className="text-yellow-400">{openedState.name}</span> are being curated.
              </p>
              <button
                onClick={() => setOpenedState(null)}
                className="bg-yellow-500 text-black px-6 py-2.5 rounded-xl font-bold font-sans text-sm hover:bg-yellow-600 transition"
              >
                Back to All States
              </button>
            </div>
          )}

          {/* ========================================================================= */}
          {/* IMAGE DETAIL VIEW MODAL WITH 1-3 SENTENCE CULTURAL DESCRIPTION & ANIMATION */}
          {/* ========================================================================= */}
          {lightboxIndex !== null && openedState.images[lightboxIndex] && (() => {
            const currentImg = openedState.images[lightboxIndex];
            const culturalInfo = getImageCulturalDescription(openedState.name, currentImg.name, currentImg.path);

            return (
              <div
                className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4 sm:p-6 transition-all duration-300 animate-fadeIn"
                onClick={(e) => e.target === e.currentTarget && setLightboxIndex(null)}
              >
                {/* Modal Container */}
                <div className="relative bg-stone-900 border-2 border-yellow-500/50 rounded-3xl max-w-5xl w-full max-h-[92vh] overflow-y-auto shadow-2xl flex flex-col md:flex-row overflow-hidden transition-transform duration-500 scale-100">
                  
                  {/* Close Button */}
                  <button
                    onClick={() => setLightboxIndex(null)}
                    className="absolute top-4 right-4 bg-yellow-500 text-black p-2.5 rounded-full hover:bg-yellow-600 transition shadow-2xl z-30"
                    aria-label="Close detail view"
                  >
                    <FaTimes className="text-lg" />
                  </button>

                  {/* Left / Top: Image Container */}
                  <div className="relative w-full md:w-3/5 bg-black flex items-center justify-center p-4 sm:p-6 border-b md:border-b-0 md:border-r border-stone-800">
                    
                    {/* Previous Image Arrow */}
                    <button
                      onClick={() =>
                        setLightboxIndex((prev) => (prev > 0 ? prev - 1 : openedState.images.length - 1))
                      }
                      className="absolute left-3 bg-black/70 hover:bg-yellow-500 hover:text-black text-yellow-400 p-3 rounded-full border border-yellow-500/40 transition z-20 shadow-xl"
                      aria-label="Previous image"
                    >
                      <FaChevronLeft className="text-base sm:text-xl" />
                    </button>

                    {/* Smooth Zoomed Main Image */}
                    <img
                      src={currentImg.url}
                      alt={culturalInfo.title}
                      className="max-h-[65vh] md:max-h-[75vh] w-auto max-w-full object-contain rounded-2xl shadow-2xl transition-transform duration-500 ease-out hover:scale-105"
                    />

                    {/* Next Image Arrow */}
                    <button
                      onClick={() =>
                        setLightboxIndex((prev) => (prev < openedState.images.length - 1 ? prev + 1 : 0))
                      }
                      className="absolute right-3 bg-black/70 hover:bg-yellow-500 hover:text-black text-yellow-400 p-3 rounded-full border border-yellow-500/40 transition z-20 shadow-xl"
                      aria-label="Next image"
                    >
                      <FaChevronRight className="text-base sm:text-xl" />
                    </button>
                  </div>

                  {/* Right / Bottom: Specific Cultural Description Side Panel with Entrance Animation */}
                  <div className="w-full md:w-2/5 p-6 sm:p-8 flex flex-col justify-between text-left font-sans bg-stone-900/95">
                    
                    {/* Animated Content Wrapper */}
                    <div className="animate-slideUp transition-all duration-700 delay-150">
                      <div className="flex items-center space-x-2 text-yellow-400 text-xs font-bold uppercase tracking-widest mb-3">
                        <FaMapMarkerAlt />
                        <span>{openedState.name} Heritage</span>
                      </div>

                      {/* Image Specific Title */}
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4 leading-tight">
                        {culturalInfo.title}
                      </h3>

                      <div className="w-12 h-1 bg-yellow-500 rounded-full mb-6" />

                      {/* Specific 1-3 Sentence Cultural Description */}
                      <p className="text-gray-200 text-sm sm:text-base leading-relaxed font-sans font-normal mb-6">
                        "{culturalInfo.desc}"
                      </p>
                    </div>

                    {/* Navigation Footer Controls */}
                    <div className="pt-6 border-t border-stone-800 flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() =>
                            setLightboxIndex((prev) => (prev > 0 ? prev - 1 : openedState.images.length - 1))
                          }
                          className="bg-black/60 hover:bg-stone-800 text-yellow-400 border border-yellow-500/30 px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center space-x-1"
                        >
                          <FaChevronLeft />
                          <span>Prev</span>
                        </button>
                        <button
                          onClick={() =>
                            setLightboxIndex((prev) => (prev < openedState.images.length - 1 ? prev + 1 : 0))
                          }
                          className="bg-black/60 hover:bg-stone-800 text-yellow-400 border border-yellow-500/30 px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center space-x-1"
                        >
                          <span>Next</span>
                          <FaChevronRight />
                        </button>
                      </div>

                      <button
                        onClick={() => setLightboxIndex(null)}
                        className="bg-yellow-500 text-black px-5 py-2 rounded-xl text-xs font-bold hover:bg-yellow-600 transition shadow-lg"
                      >
                        Close
                      </button>
                    </div>

                  </div>
                </div>
              </div>
            );
          })()}

        </div>
      ) : (
        /* ========================================================================= */
        /* VIEW CONDITION 2: MAIN HERITAGE PAGE */
        /* ========================================================================= */
        <>
          {/* SECTION 1: Existing State Manuscript Collection Header */}
          <div className="max-w-7xl mx-auto w-full px-6 mb-10 flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#371D10]">
                State Manuscript Archives ({filteredData.length})
              </h2>
              <p className="text-xs sm:text-sm text-gray-300 font-sans">
                Click on any card to view detailed historical manuscript records.
              </p>
            </div>

            {/* Search Input for Section 1 */}
            <div className="relative w-full md:w-80">
              <input
                type="text"
                placeholder="Search state or manuscript..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-black/60 border border-yellow-500/40 rounded-full py-2.5 pl-4 pr-10 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all shadow-md font-sans"
              />
              <FaSearch className="absolute right-3.5 top-3 text-yellow-500 text-sm" />
            </div>
          </div>

          {/* Interactive Responsive Grid for Section 1 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-6 w-full mb-16">
            {filteredData.map((item, i) => (
              <div
                key={i}
                onClick={() => setSelectedManuscript(item)}
                className="group relative bg-black/40 rounded-2xl overflow-hidden shadow-xl border border-yellow-500/20 hover:border-yellow-500/80 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl cursor-pointer flex flex-col"
              >
                {/* Image Container with Smooth Zoom */}
                <div className="relative w-full h-64 overflow-hidden bg-stone-900">
                  <img
                    src={item.img}
                    alt={item.state}
                    onError={(e) => {
                      e.target.src = topImage;
                    }}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />

                  {/* Dark Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-85 group-hover:opacity-90 transition-opacity duration-300" />

                  {/* Category Badge */}
                  <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full border border-yellow-500/40 text-xs font-bold text-yellow-400 shadow-md font-sans">
                    {item.category}
                  </div>

                  {/* State Name & Title Overlay */}
                  <div className="absolute bottom-0 inset-x-0 p-5 text-left">
                    <div className="flex items-center space-x-2 text-yellow-400 text-xs font-semibold mb-1 uppercase tracking-wider font-sans">
                      <FaMapMarkerAlt />
                      <span>{item.state}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white tracking-wide group-hover:text-yellow-400 transition-colors drop-shadow-md">
                      {item.title}
                    </h3>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="p-5 bg-black/50 flex-1 flex flex-col justify-between border-t border-stone-800">
                  <p className="text-gray-200 text-xs sm:text-sm leading-relaxed font-sans line-clamp-3 mb-4">
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between text-xs font-bold text-yellow-500 group-hover:text-yellow-400 font-sans pt-2 border-t border-yellow-500/10">
                    <span className="flex items-center space-x-1.5">
                      <FaBookOpen className="text-xs" />
                      <span>View Manuscript Details</span>
                    </span>
                    <span className="text-base group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Heritage Quote Divider Section */}
          <div className="max-w-4xl mx-auto my-12 px-6 text-center">
            <blockquote className="max-w-3xl mx-auto italic text-xl md:text-2xl leading-relaxed border-l-4 border-yellow-500 pl-6 bg-black/30 p-6 rounded-lg text-gray-100 shadow-md">
              "Great nations write their autobiographies in three manuscripts - the book of their deeds,
              the book of their words and the book of their art."
            </blockquote>
            <span className="block mt-4 text-lg font-semibold text-yellow-500 font-sans">
              - John Ruskin
            </span>
          </div>

          {/* ========================================================================= */}
          {/* SECTION 2: EXPLORE ALL STATE GALLERIES */}
          {/* ========================================================================= */}
          <div className="w-full bg-black/40 border-t border-yellow-500/30 py-16 px-6 mt-8">
            <div className="max-w-7xl mx-auto">
              
              {/* Section Heading */}
              <div className="text-center mb-12">
                <div className="inline-flex items-center space-x-2 text-yellow-500 text-sm font-bold uppercase tracking-widest bg-yellow-500/10 px-4 py-1.5 rounded-full border border-yellow-500/30 mb-3 font-sans">
                  <FaGlobeAsia />
                  <span>State Cultural Photo Galleries</span>
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-wide mb-4">
                  Explore State Image Collections
                </h2>
                <p className="text-gray-300 max-w-2xl mx-auto text-sm sm:text-base font-sans leading-relaxed">
                  Click on any state card to open its dedicated gallery and explore authentic heritage photos.
                </p>
              </div>

              {/* Filter & Search Bar for Section 2 */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 bg-stone-900/80 p-4 rounded-2xl border border-yellow-500/20 backdrop-blur-md">
                
                {/* Filter Tabs */}
                <div className="flex items-center space-x-2 font-sans text-xs sm:text-sm">
                  <button
                    onClick={() => setActiveTab("All")}
                    className={`px-4 py-2 rounded-xl font-bold transition-all ${
                      activeTab === "All"
                        ? "bg-yellow-500 text-black shadow-lg"
                        : "bg-black/40 text-gray-300 hover:text-white border border-stone-800"
                    }`}
                  >
                    All Regions ({stateMasterList.length})
                  </button>
                  <button
                    onClick={() => setActiveTab("State")}
                    className={`px-4 py-2 rounded-xl font-bold transition-all ${
                      activeTab === "State"
                        ? "bg-yellow-500 text-black shadow-lg"
                        : "bg-black/40 text-gray-300 hover:text-white border border-stone-800"
                    }`}
                  >
                    States (28)
                  </button>
                  <button
                    onClick={() => setActiveTab("Union Territory")}
                    className={`px-4 py-2 rounded-xl font-bold transition-all ${
                      activeTab === "Union Territory"
                        ? "bg-yellow-500 text-black shadow-lg"
                        : "bg-black/40 text-gray-300 hover:text-white border border-stone-800"
                    }`}
                  >
                    Union Territories (8)
                  </button>
                </div>

                {/* Search Input for Section 2 */}
                <div className="relative w-full sm:w-72">
                  <input
                    type="text"
                    placeholder="Filter state or UT name..."
                    value={allIndiaQuery}
                    onChange={(e) => setAllIndiaQuery(e.target.value)}
                    className="w-full bg-black/70 border border-yellow-500/30 rounded-xl py-2 pl-3.5 pr-9 text-xs sm:text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 font-sans"
                  />
                  <FaSearch className="absolute right-3 top-3 text-yellow-500 text-xs" />
                </div>
              </div>

              {/* 36 State & Union Territory Cards Grid (No technical image counts or folder paths) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-6">
                {filteredAllIndiaData.map((stateObj) => (
                  <div
                    key={stateObj.id}
                    onClick={() => handleOpenStateGallery(stateObj)}
                    className="group relative bg-stone-900/90 rounded-2xl overflow-hidden shadow-lg border border-yellow-500/20 hover:border-yellow-500/80 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl cursor-pointer flex flex-col"
                  >
                    {/* Image Container */}
                    <div className="relative w-full h-52 overflow-hidden bg-stone-950">
                      <img
                        src={stateObj.coverImg}
                        alt={stateObj.name}
                        onError={(e) => {
                          e.target.src = topImage;
                        }}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      />

                      {/* Dark Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                      {/* State Name Displayed over image */}
                      <div className="absolute bottom-0 inset-x-0 p-4 text-left">
                        <div className="flex items-center space-x-1.5 text-yellow-400 text-[10px] font-bold uppercase tracking-wider mb-0.5 font-sans">
                          <FaMapMarkerAlt />
                          <span>{stateObj.type}</span>
                        </div>
                        <h3 className="text-lg font-bold text-white tracking-wide group-hover:text-yellow-400 transition-colors drop-shadow-md leading-tight">
                          {stateObj.name}
                        </h3>
                      </div>
                    </div>

                    {/* Card Description & CTA */}
                    <div className="p-4 bg-stone-900/90 flex-1 flex flex-col justify-between border-t border-stone-800">
                      <p className="text-gray-300 text-xs leading-relaxed font-sans line-clamp-3 mb-3">
                        {stateObj.description}
                      </p>

                      <div className="flex items-center justify-between text-xs font-bold text-yellow-500 group-hover:text-yellow-400 font-sans pt-2.5 border-t border-yellow-500/10">
                        <span className="flex items-center space-x-1.5">
                          <FaLandmark className="text-xs" />
                          <span>Open State Gallery</span>
                        </span>
                        <span className="text-base group-hover:translate-x-1 transition-transform">→</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Empty Filter State */}
              {filteredAllIndiaData.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-300 font-sans mb-4">No states or union territories match "{allIndiaQuery}".</p>
                  <button
                    onClick={() => {
                      setAllIndiaQuery("");
                      setActiveTab("All");
                    }}
                    className="bg-yellow-500 text-black px-4 py-2 rounded-xl font-bold text-xs hover:bg-yellow-600 transition font-sans"
                  >
                    Reset Filters
                  </button>
                </div>
              )}

            </div>

            {/* Festive Calendar Section (Below State/UT Heritage Image Gallery) */}
            <section className="mt-16 pt-12 border-t-2 border-yellow-500/30 w-full max-w-7xl mx-auto px-4 mb-16">
              <div className="bg-white p-6 sm:p-10 rounded-3xl border-4 border-yellow-500 shadow-2xl text-gray-900">
                <FestiveCalendarApp />
              </div>
            </section>
          </div>
        </>
      )}

      {/* Manuscript Detail Modal (For Section 1) */}
      {selectedManuscript && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50 px-4 py-8 animate-fadeIn"
          onClick={(e) => e.target === e.currentTarget && setSelectedManuscript(null)}
        >
          <div className="relative bg-stone-900 border-2 border-yellow-500/50 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 text-left">
            <button
              onClick={() => setSelectedManuscript(null)}
              className="absolute top-4 right-4 bg-yellow-500 text-black p-2 rounded-full hover:bg-yellow-600 transition shadow-lg"
              aria-label="Close modal"
            >
              <FaTimes className="text-lg" />
            </button>

            <div className="w-full h-64 sm:h-80 rounded-xl overflow-hidden mb-6 shadow-xl border border-yellow-500/30">
              <img
                src={selectedManuscript.img}
                alt={selectedManuscript.state}
                onError={(e) => {
                  e.target.src = topImage;
                }}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex items-center space-x-2 text-yellow-400 text-sm font-bold uppercase tracking-wider mb-2 font-sans">
              <FaMapMarkerAlt />
              <span>{selectedManuscript.state}, India</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
              {selectedManuscript.title}
            </h2>

            {selectedManuscript.category && (
              <div className="inline-block bg-yellow-500/20 text-yellow-300 text-xs font-semibold px-3 py-1 rounded-full border border-yellow-500/40 mb-4 font-sans">
                {selectedManuscript.category}
              </div>
            )}

            <p className="text-gray-200 text-sm sm:text-base leading-relaxed font-sans mb-6">
              {selectedManuscript.description}
            </p>

            <div className="border-t border-stone-800 pt-4 flex justify-between items-center text-xs text-gray-400 font-sans">
              <span>AGARAM Indian Heritage Archives</span>
              <button
                onClick={() => setSelectedManuscript(null)}
                className="bg-yellow-500 text-black px-5 py-2 rounded-lg font-bold hover:bg-yellow-600 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
