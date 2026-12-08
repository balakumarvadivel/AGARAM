// src/config/manuscriptsConfig.js
import img1 from "../assets/img.1.webp";
import img2 from "../assets/img.2.webp";
import img3 from "../assets/img.3.webp";
import img4 from "../assets/img.4.webp";
import img5 from "../assets/img.5.webp";
import img6 from "../assets/img.6.webp";
import img7 from "../assets/img.7.webp";

// Storytelling Videos exclusively for 360° Temple Manuscript Gallery (demo3, demo4, demo5)
import demoVideo3 from "../assets/demo3.mp4";
import demoVideo4 from "../assets/demo4.mp4";
import demoVideo5 from "../assets/demo5.mp4";

// Array containing ONLY demo3, demo4, demo5 for the 360° Temple Module
export const storytellingVideos = [
  { id: "demo3", name: "Storytelling Video 3 (demo3)", src: demoVideo3 },
  { id: "demo4", name: "Storytelling Video 4 (demo4)", src: demoVideo4 },
  { id: "demo5", name: "Storytelling Video 5 (demo5)", src: demoVideo5 },
];

export const manuscriptsConfig = [
  {
    id: "ms-1",
    title: "Grantha Royal Consecration Inscription",
    era: "c. 1010 CE • Rajaraja Chola I Era",
    image: img1,
    assetPath: "src/assets/img.1.webp",
    description: "Foundational epigraphic record carved into the stone plinth of the Brihadisvara Temple main sanctum, documenting the royal decree of King Rajaraja Chola I.",
    extractedText: `ஸ்ரீ ராஜராஜ தேவற்கு யாண்டு இருபத்தாறாவது வரை தஞ்சாவூர் ஸ்ரீ ராஜராஜீஸ்வரம் உடைய பரமசுவாமிக்கு கொடுத்த பொன்னின் திருப்பரிவட்டங்களும், இரத்தினாபரணங்களும், வெள்ளிப் பாத்திரங்களும் தேவரடியார்களுக்கும் கோயில் ஊழியர்களுக்கும் வழங்கப்பட்ட நிவந்தங்களும் இக்கல்லில் வெட்டினபடி.

காந்தளூர்ச் சாலை கலமறுத்தருளி வேங்கை நாடும் கங்கபாடியும் நுளம்பபாடியும் தடிகைபாடியும் குடமலை நாடும் கொல்லமும் கலிங்கமும் ஈழமண்டலமும் இரட்டபாடி ஏழரை இலக்கமும் திண்டிறல் வென்றி தண்டால் கொண்ட கொப்பரகேசரி வர்மனான ஸ்ரீ ராஜராஜ தேவர் தஞ்சாவூர் திருக்கற்றளி எழுந்தருளுவித்த ஸ்ரீ ராஜராஜீஸ்வரமுடையார்க்கு அளித்த தானங்கள்.`,
    englishTranslation: `In the twenty-sixth year of the reign of Sri Rajaraja Deva, this stone inscription records the gold ceremonial vestments, gem-studded ornaments, and silver vessels presented to the supreme deity of Sri Rajarajesvaram at Thanjavur, as well as the royal endowments granted for the temple dancers, musicians, and sacred staff.

Having conquered through his valiant army Kantalur Salai, Vengi Nadu, Gangapadi, Nulambapadi, Tadigaipadi, Kudamalai Nadu, Kollam, Kalinga, Ilamandalam, and the seven and a half lakh territory of Rattam, Sri Rajaraja Deva, alias Rajakesarivarman, established this magnificent stone temple and caused these sacred royal gifts to be engraved perpetually upon its granite walls.`,
    storyScript: `As the grand Vimana of Brihadisvara Temple reached towards the heavens in 1010 CE, Emperor Rajaraja Chola I commissioned royal scribes to carve his decree directly into the living granite. This manuscript inscription stands as an imperishable testament to an empire where art, devotion, and imperial governance united under the sacred spire of Thanjavur.`,
    defaultVideo: demoVideo3,
  },
  {
    id: "ms-2",
    title: "Palmyra Leaf Hymns & Musical Notation",
    era: "c. 11th Century CE • Chola Kingdom",
    image: img2,
    assetPath: "src/assets/img.2.webp",
    description: "Preserved palmyra leaf manuscript featuring ancient Tamil script and musical notations used by the 48 Oduvars appointed to sing Devaram hymns at the temple.",
    extractedText: `மண்ணில் நல்லவண்ணம் வாழலாம் வைகலும்
எண்ணின் நல்லகதிக்கு யாதும்ஓர் குறைவிலை
கண்ணின் நல்லஃதுறும் கழுமல வளநகர்ப்
பெண்ணின் நல்லாளொடும் பெருந்தகை இருந்ததே.

திருச்சிற்றம்பலம். தஞ்சாவூர் பெரியகோயிலில் நாள்தோறும் யாழ் மற்றும் பண்ணிசையுடன் திருமுறை விண்ணப்பம் செய்யும் பொருட்டு நாற்பத்தெட்டு ஓதுவா மூர்த்திகளும் இரு மத்தளக்காரர்களும் நியமிக்கப்பெற்றனர்.`,
    englishTranslation: `One can truly flourish upon this earth in goodness each day; if one contemplates the divine, there shall be no lack in reaching the supreme goal. In the prosperous city of Kazhumalam, the Supreme Being resides gracefully alongside the divine Mother.

Thiruchitrambalam. By royal imperial charter at Thanjavur Big Temple, forty-eight master Oduvars and two percussionists were permanently endowed to recite and sing these sacred Tevaram hymns accompanied by the Yazh lute daily in the temple corridors.`,
    storyScript: `Deep within the pillared halls of Thanjavur, Forty-Eight master singers gathered at sunrise. Their voices echoed off ancient stones, chanting verses preserved on delicate palm leaves. This manuscript reflects how music was woven into the daily spiritual pulse of the Great Chola Temple.`,
    defaultVideo: demoVideo4,
  },
  {
    id: "ms-3",
    title: "Tiruvalangadu & Thanjavur Royal Copper Charter",
    era: "c. 1015 CE • Imperial Chola Decree",
    image: img3,
    assetPath: "src/assets/img.3.webp",
    description: "Copper plate royal charter containing Tamil and Grantha script detailing land grants (Devadana) and tax exemptions for temple craftspeople and sculptors.",
    extractedText: `ஸ்வஸ்திஸ்ரீ! கோப்பரகேசரி வர்மரான ஸ்ரீ ராஜேந்திர சோழ தேவர் உத்தரவின்படி தஞ்சாவூர் பெரியகோயில் திருப்பணிக்கும் வழிபாட்டிற்கும் ஒதுக்கப்பட்ட தேவதான கிராமங்களின் எல்லைகளும் இறையிலி நிலங்களும் வரையறுக்கப்பட்டன.

இக்கிராமங்களிலிருந்து பெறப்படும் நெல் மற்றும் பொன் அளவைகள் அனைத்தும் ஸ்ரீ ராஜராஜீஸ்வரம் பண்டாரத்தில் ஆண்டுதோறும் முறைப்படி சேர்க்கப்படல் வேண்டும். இக்கட்டளையை மீறுவோர்க்கு அரச தண்டனை விதிக்கப்படும்.`,
    englishTranslation: `Hail Prosperity! Under the royal command of Sri Rajendra Chola Deva, son of Rajaraja I, the boundaries of the tax-free temple villages (Devadana) assigned for the ongoing maintenance and sacred rituals of Thanjavur Great Temple are hereby demarcated.

All yields of paddy and gold collected from these designated lands shall be delivered annually into the royal treasury of Sri Rajarajesvaram. Whosoever honors this decree shall partake in divine merit through generations.`,
    storyScript: `Bound together by a massive copper ring bearing the royal Chola crest, these metal leaves guaranteed that thousands of artisans, sculptors, and priests were supported by the fertile delta of the Cauvery River, ensuring the temple flourished for a millennium.`,
    defaultVideo: demoVideo5,
  },
  {
    id: "ms-4",
    title: "Silpa Sastra Architectural & Iconometry Manual",
    era: "c. 1005 CE • Temple Artisan Guild",
    image: img4,
    assetPath: "src/assets/img.4.webp",
    description: "Rare architectural and sculptural manuscript guiding the precise mathematical proportions (Talamana) and lost-wax bronze casting methods for Chola sacred icons.",
    extractedText: `ஸ்ரீ ராஜராஜீஸ்வர விமான சிற்ப சாஸ்திர சுவடி:
உத்தம தசதாள அளவின்படி ஈசனின் திருவுருவமும் நடராஜ பெருமானின் பஞ்சலோக விக்கிரகமும் வார்த்தல் வேண்டும். பீடத்தின் உயரமும் சிகரத்தின் கோணமும் சூரிய ஒளியின் நிழல் விழாவண்ணம் கணக்கிடப்பட வேண்டும்.

பஞ்சலோகம்: செம்பு, வெள்ளி, தங்கம், துத்தநாகம், ஈயம் ஆகிய ஐந்து உலோகங்களின் துல்லியமான கலவை கொண்டு மெழுகு அச்சு முறையில் திருமேனி உருவாக்கப்பட வேண்டும்.`,
    englishTranslation: `Architectural Manual of the Sri Rajarajesvaram Spire:
The sacred icon of Supreme Shiva and the Panchaloha bronze statue of Nataraja shall be cast strictly following the Uttama Dasa-Tala proportions. The height of the pedestal and the geometric angle of the Vimana tower are calculated so that its shadow falls harmoniously upon the courtyard.

Panchaloha: The divine bronze image must be crafted via the lost-wax casting technique using a precise alloy of five sacred metals: copper, silver, gold, zinc, and lead.`,
    storyScript: `In the hot bronze foundries of 11th-century Thanjavur, master sculptors followed geometric formulas inscribed on leaf manuscripts. Through exact mathematical ratios and fluid artistry, they transformed molten metal into world-renowned Chola bronzes.`,
    defaultVideo: demoVideo3,
  },
  {
    id: "ms-5",
    title: "Chola Mural Chronicle & Mineral Fresco Guide",
    era: "c. 1010 CE • Ambulatory Wall Frescoes",
    image: img5,
    assetPath: "src/assets/img.5.webp",
    description: "Manuscript documentation describing the mineral pigment recipes and mythological themes portrayed in the inner ambulatory wall paintings of the sanctum.",
    extractedText: `தஞ்சாவூர் ஸ்ரீ ராஜராஜீஸ்வரம் சுவரோவிய சுவடி:
கருவறை சுற்றாழிப் பாதையில் சிவபெருமானின் திரிபுராந்தக மூர்த்தி கோலமும், சேரமான் பெருமாளுடன் சுந்தரமூர்த்தி நாயனார் கயிலாயம் செல்லும் காட்சியும் இயற்கை மூலிகை வர்ணங்களால் வரையப்பெற்றன.

மஞ்சள், காவி, நீலம், வெள்ளை ஆகிய இயற்கைச் சாயங்களை சுண்ணாம்புச் சுவரில் ஈரப்பதம் உள்ளபோதே பூசி ஓவியம் தீட்டும் சினேக முறை பயன்படுத்தப்பட்டது.`,
    englishTranslation: `Thanjavur Sri Rajarajesvaram Wall Painting Manuscript:
Along the dark ambulatory passage surrounding the sanctum sanctorum, the mighty form of Lord Shiva as Tripurantaka and Saint Sundarar's journey to Mount Kailasa alongside Cheraman Perumal are painted using natural herbal pigments.

The fresco-secco technique was executed using natural ochre, indigo, lime white, and mineral earths applied directly onto the wet lime plaster walls to preserve brilliance for centuries.`,
    storyScript: `Hidden inside the hollow double walls of the main tower lie magnificent 1,000-year-old Chola frescoes. This manuscript unravels the secrets of ancient artists who painted expressive divine sagas using lapis, ochre, and herbal binders.`,
    defaultVideo: demoVideo4,
  },
  {
    id: "ms-6",
    title: "Royal Treasury Gem & Ornament Register",
    era: "c. 1014 CE • Princess Kundavai Registry",
    image: img6,
    assetPath: "src/assets/img.6.webp",
    description: "Epigraphic catalog detailing royal crown jewels, diamond-encrusted crowns, and rubies donated to the deity by Princess Kundavai Pirattiyar.",
    extractedText: `அழ்வார் பராந்தகன் குந்தவையார் தன் தமையனார் ஸ்ரீ ராஜராஜ தேவர் எழுந்தருளுவித்த திருக்கற்றளி ஈசனுக்கு அளித்த திருவாபரணங்கள்:

நவரத்தினக் கிரீடம் ஒன்று - எடை நாற்பத்து ஐந்து கழஞ்சு. இதில் பதிக்கப்பட்ட மணிகள்: மாணிக்கம் 120, வைரம் 45, முத்து 300.
பொன்னாலான திருவடி மலர் ஜோடி ஒன்று - எடை எண்பது கழஞ்சு. இத்திருவாபரணங்கள் என்றும் இறைவனின் திருப்பணியில் இருக்கக் கடவது.`,
    englishTranslation: `Royal Gift Registry of Princess Kundavai Pirattiyar, elder sister of King Rajaraja Deva, presented to the Great Lord of the stone temple:

One Navaratna crown of precious gems - weight forty-five Kalanju. Set with 120 rubies, 45 diamonds, and 300 fine pearls.
One pair of solid gold lotus feet - weight eighty Kalanju. These royal sacred ornaments shall adorn the deity perpetually during grand festival processions.`,
    storyScript: `Princess Kundavai, beloved elder sister of King Rajaraja I, poured her personal fortune into the temple. Scribes carefully weighed every pearl and ruby on precision scales, recording each jewel onto stone and leaf ledgers so future generations would remember her devotion.`,
    defaultVideo: demoVideo5,
  },
  {
    id: "ms-7",
    title: "Astronomical & Temple Festival Calendar (Panchangam)",
    era: "c. 1012 CE • Thanjavur Court Astronomers",
    image: img7,
    assetPath: "src/assets/img.7.webp",
    description: "Ancient Tamil calendar manuscript marking solar transits, lunar eclipses, and the grand Chitra Brahmotsavam festival dates of Brihadisvara Temple.",
    extractedText: `சித்திரை திருவிழா பஞ்சாங்கக் குறிப்பு:
சித்திரை மாத சித்திரை நட்சத்திரத்தன்று ஸ்ரீ ராஜராஜீஸ்வரமுடையாருக்கு பிரம்மோற்சவக் கொடியேற்றம் நிகழ வேண்டும்.
சூரியன் மேஷ ராசியில் பிரவேசிக்கும் புண்ணிய காலத்தில் தீர்த்தவாரியும், இரவில் திருத்தேர் உலாவும் முறைப்படி நடத்தப்பட வேண்டும்.

நட்சத்திரக் கணக்கீடு: பௌர்ணமி கூடும் சுபயோக சுபதினத்தில் சோழ மண்டலத்து மக்கள் அனைவரும் தஞ்சாவூர் நகரில் கூடி பெருவிழாக் காண்பர்.`,
    englishTranslation: `Chitra Festival Astronomical Almanac Note:
On the day of the Chitra star in the month of Chithirai (April-May), the sacred flag hoisting for the annual Brahmotsavam of Sri Rajarajesvaram shall commence.
During the auspicious solar transit into Aries, the holy bathing ritual (Teerthavari) and the night chariot procession (Rathotsavam) must be conducted according to ancient Agamic rites.

Star Alignment: On the full moon day when the planetary transits align in harmony, citizens across the Chola kingdom shall gather in Thanjavur to celebrate the grand festival.`,
    storyScript: `Under starry tropical skies, Chola court astronomers calculated cosmic cycles on leaf charts. Their precise celestial measurements determined the exact hour when the giant wooden temple chariot rolled through the streets of Thanjavur amidst thousands of cheering pilgrims.`,
    defaultVideo: demoVideo3,
  },
];
