// src/pages/Upload.jsx
import React, { useState, useEffect } from "react";
import demoVideo1 from "../assets/demo1.mp4";
import demoVideo2 from "../assets/demo2.mp4";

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
  const [previewUrl, setPreviewUrl] = useState(null);
  const [selectedImageType, setSelectedImageType] = useState(1); // 1 = Image 1 (Tamil/Thanjavur), 2 = Image 2 (Hindi/Kurukshetra)
  const [errorMessage, setErrorMessage] = useState("");

  // Workflow Steps:
  // 0 = Idle (File selected or unselected, no results shown)
  // 1 = Processing image (3-second timer running)
  // 2 = Image + Text displayed (10-second timer running for video reveal)
  // 3 = Image + Text + Video displayed (Video paused)
  const [step, setStep] = useState(0);
  const [timerCount, setTimerCount] = useState(0);

  // Exact Tamil and English texts for Image 1 (Thanjavur Inscription)
  const tamilText1 = `திருமகளைப் போலப் பெருநிலச் செல்வத்தைத் தனக்கே உரிமையாக்கிக் கொண்டு, பல நாடுகளை வென்று புகழ் பெற்ற கோப்பரகேசரி வர்மனான ஸ்ரீ இராஜராஜ தேவர், தஞ்சாவூரில் மகத்தான திருக்கற்றளியை எழுப்பினார். இக்கோவில் ஸ்ரீ இராஜராஜீஸ்வரம் உடைய பரமசுவாமிக்கு அர்ப்பணிக்கப்பட்டது.

இராஜராஜ சோழ தேவர் தமது ஆட்சிக்காலத்தில் வென்ற நாடுகளின் பெருமையையும், தமது அரசின் வளத்தையும் வெளிப்படுத்தும் வகையில் இம்மாபெரும் ஆலயத்தை உருவாக்கினார். காந்தளூர்ச் சாலையில் நிகழ்த்திய வெற்றியிலிருந்து வேங்கை நாடு, கங்கபாடி, தடிகைப்பாடி, நுளம்பபாடி, குடமலை நாடு, கொல்லம், கலிங்கம், ஈழமண்டலம் மற்றும் பல பகுதிகளில் பெற்ற வெற்றிகள் அவரது மெய்க்கீர்த்தியில் குறிப்பிடப்படுகின்றன.

தஞ்சாவூரில் எழுப்பப்பட்ட இத்திருக்கோவில் கற்களால் கட்டப்பட்ட மிகப்பெரிய சிவாலயமாக விளங்கியது. இறைவன் இராஜராஜீஸ்வரருக்குத் தேவையான நிவந்தங்களும் வழிபாட்டுப் பொருட்களும் முறையாக வழங்கப்பட வேண்டும் என்று அரசாணைகள் பிறப்பிக்கப்பட்டன. அரசர் தாம் வழங்கிய பொருட்களும், அவரது அக்காள் குந்தவைப் பிராட்டியார் வழங்கிய பொருட்களும், அரசியர்கள் வழங்கிய பொருட்களும், பிற நன்கொடையாளர்கள் வழங்கிய பொருட்களும் கோவிலின் கற்சுவர்களில் பதிவு செய்யப்பட வேண்டும் என்று ஆணையிட்டார்.`;

  const englishText1 = `Having made the wealth of the vast earth his own, like the goddess of prosperity, Sri Rajaraja Deva, the Rajakesarivarman who became renowned through his victories over many territories, caused a magnificent stone temple to be built at Thanjavur. The temple was dedicated to the supreme deity of Sri Rajarajesvaram.

During his reign, Rajaraja Chola created this great temple as a monument reflecting both the prosperity of his kingdom and the achievements of his reign. His royal historical record mentions victories at Kantalaur, Vengi, Gangapadi, Tadigaipadi, Nulambapadi, Kudamalai Nadu, Kollam, Kalinga, the territory of Lanka and other regions.

The temple established at Thanjavur became one of the greatest stone temples dedicated to Shiva. Royal orders were issued to ensure that the necessary endowments and materials required for the worship of Rajarajesvara were properly provided. The king ordered that his own gifts, the gifts of his elder sister Kundavai, the gifts of his queens and the gifts of other donors should be recorded on the stone walls of the temple.`;

  // Exact Hindi and English texts for Image 2 (Kurukshetra Battlefield)
  const hindiText2 = `कुरुक्षेत्र के रणभूमि में कौरवों और पाण्डवों की सेनाएँ आमने-सामने खड़ी थीं। दोनों पक्षों के महान योद्धा युद्ध के लिए तैयार थे। शंखों, नगाड़ों और रणवाद्यों की ध्वनि से पूरा युद्धक्षेत्र गूँज उठा। भीष्म कौरव सेना के सेनापति थे और उनके नेतृत्व में विशाल कौरव सेना युद्ध के लिए आगे बढ़ी।

युद्ध आरम्भ होते ही दोनों पक्षों के योद्धाओं ने एक-दूसरे पर बाणों की वर्षा करनी शुरू कर दी। रथों की गति से धरती काँपने लगी और हाथियों तथा घोड़ों की गर्जना से रणभूमि भर गई। तलवारों, भालों, फरसों और अनेक प्रकार के अस्त्र-शस्त्रों से योद्धा एक-दूसरे पर प्रहार करने लगे।

भीष्म ने अपने धनुष से तीव्र गति से बाण चलाए और अनेक पाण्डव योद्धाओं को घायल किया। पाण्डव पक्ष के योद्धाओं ने भी चारों ओर से भीष्म पर आक्रमण किया। अर्जुन और भीष्म के बीच भयंकर युद्ध हुआ। दोनों महान धनुर्धर एक-दूसरे पर लगातार बाण चलाते रहे।

युद्ध इतना भयंकर था कि कुछ समय के लिए योद्धाओं को अपने ही संबंधियों और मित्रों की पहचान करना कठिन हो गया। चारों ओर रथ, घोड़े, हाथी और सैनिक युद्ध में लगे हुए थे। दोनों पक्ष अपनी पूरी शक्ति से विजय प्राप्त करने के लिए संघर्ष कर रहे थे।`;

  const englishText2 = `On the battlefield of Kurukshetra, the armies of the Kauravas and Pandavas stood facing each other. The great warriors on both sides were ready for battle. The entire battlefield echoed with the sounds of conches, drums and other instruments of war. Bhishma was the commander of the Kaurava army, and under his leadership the enormous Kaurava forces advanced into battle.

As the battle began, warriors on both sides started showering arrows upon one another. The earth seemed to tremble beneath the movement of the chariots, while the cries of elephants and horses filled the battlefield. Warriors attacked one another with swords, spears, axes, arrows and many other weapons.

Bhishma rapidly released arrows from his bow and wounded many Pandava warriors. The warriors of the Pandava army then attacked Bhishma from all sides. A fierce battle took place between Arjuna and Bhishma. The two great archers continuously shot arrows at each other.

The battle became so intense that, for a time, warriors found it difficult to distinguish their own relatives and friends from their enemies. Chariots, horses, elephants and soldiers were engaged in combat everywhere. Both sides fought with all their strength to achieve victory.`;

  // ESC key to close scanner modal
  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === "Escape") setOpenScanner(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  // Sequential Timers: 3s delay for text (Step 1 -> 2), then separate 10s delay for video (Step 2 -> 3)
  useEffect(() => {
    let timer;

    // Timer 1: 3-second delay after Upload button click before showing text
    if (step === 1 && timerCount > 0) {
      timer = setInterval(() => {
        setTimerCount((prev) => {
          if (prev <= 1) {
            setStep(2); // Display uploaded image + text and start 10s video timer
            return 10;  // 10-second countdown for video reveal
          }
          return prev - 1;
        });
      }, 1000);
    }

    // Timer 2: 10-second delay starting ONLY AFTER text is displayed before revealing video
    if (step === 2 && timerCount > 0) {
      timer = setInterval(() => {
        setTimerCount((prev) => {
          if (prev <= 1) {
            setStep(3); // Reveal demo video player
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [step, timerCount]);

  // Handle file selection
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setErrorMessage(""); // Clear previous error on new file selection
      setStep(0);
      setTimerCount(0);
    }
  };

  // Handle Upload button click (Validates image 1 vs image 2 vs invalid image)
  const handleUpload = () => {
    if (!selectedFile) return alert("Please select an image file first!");

    setErrorMessage("");

    const fileName = selectedFile.name.toLowerCase();

    // Specific match criteria for Image 2
    const isImage2 =
      fileName.includes("image2") ||
      fileName.includes("img2") ||
      fileName.includes("demo2") ||
      fileName.includes("kurukshetra") ||
      fileName.includes("hindi") ||
      fileName === "2.jpg" ||
      fileName === "2.png" ||
      fileName === "2.jpeg" ||
      fileName === "2.webp";

    // Specific match criteria for Image 1
    const isImage1 =
      fileName.includes("image1") ||
      fileName.includes("img1") ||
      fileName.includes("demo1") ||
      fileName.includes("thanjavur") ||
      fileName.includes("tamil") ||
      fileName === "1.jpg" ||
      fileName === "1.png" ||
      fileName === "1.jpeg" ||
      fileName === "1.webp";

    if (isImage2) {
      setSelectedImageType(2);
      setStep(1);
      setTimerCount(3);
    } else if (isImage1) {
      setSelectedImageType(1);
      setStep(1);
      setTimerCount(3);
    } else {
      // Any other image is rejected
      setStep(0);
      setErrorMessage("Invalid image. Please upload a valid image.");
    }
  };

  return (
    <div className="min-h-screen text-parchment font-serif overflow-x-hidden relative">
      {/* Upload Section */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-[#371D10]">
          Contribute Your Document
        </h2>
        <p className="max-w-3xl mx-auto mb-8 text-base text-white bg-gray-700/70 p-4 rounded">
          Help us preserve our heritage by uploading or scanning.
        </p>

        <div className="flex flex-col md:flex-row gap-8 justify-center mb-8">
          {/* Active Image Upload */}
          <div className="bg-black/30 p-6 rounded-lg shadow-md w-full max-w-xs border border-yellow-500/30">
            <h3 className="text-xl font-semibold text-[#371D10] mb-4">Image Upload</h3>

            <input
              type="file"
              accept="image/*,.pdf"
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
              className="bg-yellow-500 text-black px-4 py-2 rounded-md hover:bg-yellow-600 transition font-medium w-full"
            >
              Upload Image
            </button>
          </div>

          {/* Camera Option - Unchanged Original Implementation */}
          <div className="bg-black/30 p-6 rounded-lg shadow-md w-full max-w-xs border border-yellow-500/30">
            <h3 className="text-xl font-semibold text-[#371D10] mb-4">Camera</h3>
            <p className="text-gray-200 mb-4 text-sm">
              Use your device camera to scan directly.
            </p>
            <button
              onClick={() => setOpenScanner(true)}
              className="bg-yellow-500 text-black px-6 py-2 rounded-md hover:bg-yellow-600 transition font-medium w-full"
            >
              Start Scanning
            </button>
          </div>
        </div>

        {/* Invalid Image Error Alert */}
        {errorMessage && (
          <div className="bg-red-950/80 border-2 border-red-600 text-red-200 p-4 rounded-lg max-w-xl mx-auto mb-8 shadow-lg text-center animate-fadeIn">
            <p className="font-bold text-base sm:text-lg">
              {errorMessage}
            </p>
          </div>
        )}

        {/* Step 1: 3-Second Processing Indicator */}
        {step === 1 && (
          <div className="bg-black/50 p-6 rounded-lg max-w-xl mx-auto text-center border border-yellow-500/30 mb-8 animate-pulse">
            <h3 className="text-xl font-bold text-yellow-400 mb-2">Processing Manuscript Image...</h3>
            <p className="text-gray-300 text-base">
              Extracting text in <span className="font-extrabold text-yellow-400 text-2xl px-2">{timerCount}</span> seconds.
            </p>
          </div>
        )}

        {/* Step 2 & 3: Uploaded Image + Text Displayed */}
        {step >= 2 && (
          <div className="max-w-6xl mx-auto mb-12 space-y-8 animate-fadeIn">
            {/* Uploaded Manuscript Image Display */}
            {previewUrl && (
              <div className="bg-black/40 p-6 rounded-lg shadow-md max-w-xl mx-auto text-center border border-yellow-500/20">
                <h3 className="text-xl font-semibold text-[#371D10] mb-4">
                  Uploaded Manuscript {selectedImageType === 2 ? "" : ""}
                </h3>
                <img
                  src={previewUrl}
                  alt="Uploaded Manuscript"
                  className="max-h-[350px] mx-auto rounded-md shadow-md object-contain border border-stone-700"
                />
              </div>
            )}

            {/* Tamil/Hindi & English Text Content */}
            <div className="flex flex-col md:flex-row gap-6">
              <div className="bg-black/40 p-6 rounded-lg shadow-md flex-1 text-left border border-yellow-500/20">
                <h3 className="text-xl font-semibold text-[#371D10] mb-4 text-center">
                  {selectedImageType === 1 ? "Tamil Text" : "Hindi Text"}
                </h3>
                <p className="text-gray-100 whitespace-pre-wrap leading-relaxed text-base font-sans">
                  {selectedImageType === 1 ? tamilText1 : hindiText2}
                </p>
              </div>
              <div className="bg-black/40 p-6 rounded-lg shadow-md flex-1 text-left border border-yellow-500/20">
                <h3 className="text-xl font-semibold text-[#371D10] mb-4 text-center">English Text</h3>
                <p className="text-gray-100 whitespace-pre-wrap leading-relaxed text-base font-serif">
                  {selectedImageType === 1 ? englishText1 : englishText2}
                </p>
              </div>
            </div>

            {/* Step 2: 10-Second Timer Banner starting ONLY after text is displayed */}
            {step === 2 && (
              <div className="bg-black/50 p-6 rounded-lg max-w-xl mx-auto text-center border border-yellow-500/30">
                <h3 className="text-xl font-bold text-yellow-400 mb-2">Preparing Demo Video...</h3>
                <p className="text-gray-300 text-base">
                  The demo video will appear in <span className="font-extrabold text-yellow-400 text-2xl px-2">{timerCount}</span> seconds.
                </p>
              </div>
            )}

            {/* Step 3: Demo Video Player Revealed (Initially Paused) */}
            {step === 3 && (
              <div className="bg-black/40 p-6 rounded-lg max-w-4xl mx-auto text-center border border-yellow-500/20 animate-fadeIn">
                <h3 className="text-2xl font-bold text-[#371D10] mb-4">
                  Demo Video {selectedImageType === 2 ? "" : ""}
                </h3>
                <video
                  key={selectedImageType}
                  controls
                  preload="metadata"
                  className="mx-auto rounded-lg shadow-xl w-full max-w-3xl bg-black"
                  src={selectedImageType === 1 ? demoVideo1 : demoVideo2}
                />
              </div>
            )}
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
              <ManuscriptScanner onScanComplete={() => { }} />
            </div>
          </div>
        )}
      </section>

      {/* Manuscripts Carousel */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-[#371D10]">
          Found Places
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
    </div>
  );
}

