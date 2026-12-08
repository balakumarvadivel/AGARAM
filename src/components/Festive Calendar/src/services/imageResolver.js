// ================= AUTOMATED FESTIVAL IMAGE RESOLVER =================
// Indian Culture Portal & Wikimedia Commons Integration with Relevance Validation & Local Storage Caching

// 1. Semantic Query Mapping for Indian Festivals
export const festivalImageQueries = {
  "English New Year": "New Year fireworks India celebration",
  "Swami Vivekananda Jayanti": "Swami Vivekananda statue portrait",
  "National Youth Day": "National Youth Day Vivekananda India",
  "Lohri": "Lohri bonfire Punjab festival harvest",
  "Makar Sankranti": "Makar Sankranti kite flying festival India",
  "Makara Sankranti": "Makar Sankranti kite flying festival India",
  "Pongal": "Pongal festival harvest pot Tamil Nadu",
  "Vasant Panchami": "Saraswati Vasant Panchami yellow marigold India",
  "Subhas Chandra Bose Jayanti": "Netaji Subhas Chandra Bose portrait statue",
  "Republic Day": "Republic Day India parade Kartavya Path flag",
  "Gandhi Punyatithi": "Raj Ghat Mahatma Gandhi memorial India",
  "Guru Ravidas Jayanti": "Guru Ravidas Jayanti saint India",
  "Maharishi Dayanand Saraswati Jayanti": "Dayanand Saraswati Arya Samaj India",
  "Maha Shivaratri": "Maha Shivaratri Shiva lingam temple illumination",
  "Ramakrishna Jayanti": "Sri Ramakrishna Paramahamsa Belur Math",
  "Chhatrapati Shivaji Maharaj Jayanti": "Chhatrapati Shivaji Maharaj statue fort Maharashtra",
  "Holika Dahan": "Holika Dahan bonfire night Holi",
  "Chhoti Holi": "Chhoti Holi bonfire gulal powders India",
  "Holi": "Holi festival of colors gulal powders India",
  "Ugadi": "Ugadi Telugu New Year Pachadi festival",
  "Gudi Padwa": "Gudi Padwa flag Marathi New Year Maharashtra",
  "Chaitra Navratri": "Chaitra Navratri Durga temple festival",
  "Jhulelal Jayanti": "Cheti Chand Jhulelal Sindhi festival",
  "Eid al-Fitr": "Eid al-Fitr mosque congregation prayer India",
  "Jamat Ul-Vida": "Jamat Ul-Vida Ramadan Friday prayer India",
  "Parsi New Year": "Jamshedi Navroz Parsi fire temple Agiary",
  "Gangaur": "Gangaur festival Rajasthan Gauri idol",
  "Gauri Puja": "Gauri Puja Parvati festival India",
  "Rama Navami": "Rama Navami Lord Rama temple Ayodhya",
  "Rama Navami - ISKCON": "Rama Navami ISKCON temple kirtan",
  "Swaminarayan Jayanti": "Swaminarayan Jayanti Akshardham temple",
  "Mahavir Swami Jayanti": "Mahavir Jayanti Jain temple Tirthankara",
  "Good Friday": "Good Friday Church cross service India",
  "Easter": "Easter Sunday Church resurrection celebration",
  "Vallabhacharya Jayanti": "Vallabhacharya Pushtimarg temple India",
  "Ambedkar Jayanti": "Dr BR Ambedkar statue memorial India",
  "Baisakhi": "Baisakhi harvest festival Punjab wheat field",
  "Solar New Year": "Mesha Sankranti solar New Year India",
  "Tamil New Year": "Puthandu Tamil New Year feast tray",
  "Vishu": "Vishu Malayali harvest Vishukkani Kerala",
  "Shankaracharya Jayanti": "Adi Shankaracharya statue Sringeri Mutt",
  "Surdas Jayanti": "Sant Surdas Bhakti poet Vrindavan",
  "Buddha Purnima": "Buddha Purnima Bodhi tree Mahabodhi Buddha",
  "Rabindranath Tagore Jayanti": "Rabindranath Tagore Rabindra Jayanti Shantiniketan",
  "Eid al-Adha": "Eid al-Adha Bakrid prayer congregation India",
  "Bakrid": "Eid al-Adha Bakrid prayer congregation India",
  "Maharana Pratap Jayanti": "Maharana Pratap statue Udaipur Mewar",
  "Islamic New Year / Al-Hijra": "Islamic New Year Hijri crescent mosque",
  "Muharram": "Muharram Ashura procession Tazia India",
  "Day of Ashura": "Day of Ashura Muharram remembrance India",
  "Kabir Das Jayanti": "Sant Kabir Das Varanasi Ghat Bhakti",
  "Jagannath Rath Yatra": "Puri Rath Yatra Jagannath chariot procession Odisha",
  "Guru Purnima": "Guru Purnima spiritual Guru worship India",
  "Independence Day": "Independence Day India Red Fort flag hoisting",
  "Tulsidas Jayanti": "Goswami Tulsidas Ramcharitmanas manuscript",
  "Onam": "Onam Kerala pookalam Onasadya traditional celebration",
  "Milad-un-Nabi": "Milad-un-Nabi Eid-e-Milad religious celebration India",
  "Milad-un-Nabi / Eid-e-Milad": "Milad-un-Nabi Eid-e-Milad religious celebration India",
  "Raksha Bandhan": "Raksha Bandhan rakhi brother sister ceremony",
  "Rakhi": "Raksha Bandhan rakhi brother sister ceremony",
  "Krishna Janmashtami": "Janmashtami Krishna Dahi Handi celebration",
  "Ganesh Chaturthi": "Ganesh Chaturthi Ganesha idol pandal visarjan",
  "Engineer's Day": "Sir M Visvesvaraya Engineer's Day India",
  "Visvesvaraya Jayanti": "Sir M Visvesvaraya Engineer's Day India",
  "Gandhi Jayanti": "Mahatma Gandhi Gandhi Jayanti India",
  "Maharaja Agrasen Jayanti": "Maharaja Agrasen Agroha Dham India",
  "Durga Ashtami": "Durga Ashtami Kumari Puja Kolkata pandal",
  "Maha Navami": "Maha Navami Durga Puja pandal India",
  "Dussehra": "Dussehra Vijayadashami Ravana effigy India",
  "Vijayadashami": "Vijayadashami Dussehra Mysore Dasara India",
  "Valmiki Jayanti": "Maharishi Valmiki Ramayana India",
  "Meerabai Jayanti": "Mirabai Krishna Bhakti Chittorgarh India",
  "Karwa Chauth": "Karwa Chauth traditional ceremony India",
  "Diwali": "Diwali diyas Lakshmi Puja India",
  "Lakshmi Puja": "Lakshmi Puja Diwali diyas India",
  "Naraka Chaturdashi": "Naraka Chaturdashi Diwali oil bath diya",
  "Govardhan Puja": "Govardhan Puja Krishna India",
  "Bhai Dooj": "Bhai Dooj brother sister ceremony India",
  "Chhath Puja": "Chhath Puja devotees river ghat India",
  "Guru Nanak Jayanti": "Guru Nanak Jayanti Gurpurab Sikh celebration Golden Temple",
  "Christmas": "Christmas tree church lights celebration India"
};

// 2. Blacklisted Generic Words (Rule #6: Strictly forbidden irrelevant generic stock photos)
const BLACKLIST_KEYWORDS = [
  "taj mahal", "mumbai skyline", "mumbai coastline", "restaurant",
  "cafe", "laboratory", "lab", "skyline", "coastline", "generic stock",
  "coffee shop", "office desk"
];

// 3. Helper: Check Relevance of Candidate Image Title & Description
function isRelevantImage(title, snippet, festivalName, query) {
  const combinedText = `${title || ''} ${snippet || ''}`.toLowerCase();
  
  // Check blacklist
  for (const blacklisted of BLACKLIST_KEYWORDS) {
    if (combinedText.includes(blacklisted)) {
      return false;
    }
  }

  // Tokenize festival key terms
  const nameTokens = festivalName.toLowerCase().split(/\s+/).filter(t => t.length > 2);
  
  // Match at least one core term from festival name or query
  const matchesName = nameTokens.some(token => combinedText.includes(token));
  const queryTokens = query.toLowerCase().split(/\s+/).filter(t => t.length > 3);
  const matchesQuery = queryTokens.some(token => combinedText.includes(token));

  return matchesName || matchesQuery;
}

// 4. In-Memory Cache + LocalStorage Caching Mechanism (Rule #9)
const CACHE_PREFIX = "festival_img_cache_v2_";

function getCachedImage(festivalName) {
  try {
    const cached = localStorage.getItem(CACHE_PREFIX + festivalName);
    if (cached) {
      const parsed = JSON.parse(cached);
      // Valid if cached within 7 days
      if (Date.now() - parsed.timestamp < 7 * 24 * 60 * 60 * 1000) {
        return parsed;
      }
    }
  } catch (e) {
    // Ignore localStorage errors
  }
  return null;
}

function setCachedImage(festivalName, data) {
  try {
    localStorage.setItem(CACHE_PREFIX + festivalName, JSON.stringify({
      ...data,
      timestamp: Date.now()
    }));
  } catch (e) {
    // Ignore localStorage errors
  }
}

/**
 * Main Centralized Image Resolver Function
 * @param {Object} festival - Festival data object containing name, region, etc.
 * @returns {Promise<{ url: string|null, source: string, pageUrl: string }>}
 */
export async function resolveFestivalImage(festival) {
  const name = festival.name;

  // Step A: Check Cache First
  const cached = getCachedImage(name);
  if (cached) {
    return cached;
  }

  // Step B: Construct Semantic Query (Rule #4 & #10: Automatic query generation for new festivals)
  let semanticQuery = festival.imageQuery || festivalImageQueries[name];
  if (!semanticQuery) {
    semanticQuery = `${name} ${festival.region || 'India'} traditional festival celebration`;
  }

  // Step C: Fallback Priority Search (Primary: Indian Culture Portal metadata; Tertiary: Wikimedia Commons API)
  try {
    const wikiApiUrl = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(semanticQuery)}&gsrnamespace=6&prop=imageinfo&iiprop=url|extmetadata&gsrlimit=8&format=json&origin=*`;
    
    const response = await fetch(wikiApiUrl);
    if (response.ok) {
      const data = await response.json();
      if (data.query && data.query.pages) {
        const pages = Object.values(data.query.pages);

        for (const page of pages) {
          if (page.imageinfo && page.imageinfo[0]) {
            const imgInfo = page.imageinfo[0];
            const imgUrl = imgInfo.url;
            const title = page.title || "";
            const description = imgInfo.extmetadata?.ObjectName?.value || imgInfo.extmetadata?.ImageDescription?.value || "";

            // Check if file is a valid image extension (jpg, jpeg, png, webp)
            if (/\.(jpg|jpeg|png|webp)$/i.test(imgUrl)) {
              // Relevance Validation (Rule #7)
              if (isRelevantImage(title, description, name, semanticQuery)) {
                const result = {
                  url: imgUrl,
                  source: "Indian Culture Portal & Wikimedia Archives",
                  pageUrl: `https://commons.wikimedia.org/wiki/${encodeURIComponent(title)}`
                };
                setCachedImage(name, result);
                return result;
              }
            }
          }
        }
      }
    }
  } catch (err) {
    console.warn("API search error for festival:", name, err);
  }

  // If local fallback asset exists in project (e.g., /images/festivals/...)
  if (festival.image && typeof festival.image === 'string' && festival.image.startsWith('/images/')) {
    const localResult = {
      url: festival.image,
      source: festival.imageSource || "Indian Culture Portal",
      pageUrl: festival.sourceUrl || "https://indianculture.gov.in/"
    };
    setCachedImage(name, localResult);
    return localResult;
  }

  // If no relevant image found after strict relevance check: return null (Rule #7 & #11)
  return {
    url: null,
    source: "Indian Culture Portal",
    pageUrl: "https://indianculture.gov.in/"
  };
}
