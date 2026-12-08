// ================= FESTIVAL DATA =================
const festivals = {
    "2026-01-14": [
        {
            name: "Makar Sankranti",
            region: "Pan-India",
            description: "Makar Sankranti marks the transition of the Sun into the zodiac sign of Makara (Capricorn). It is celebrated with kite flying, holy river dips, and sweet sesame (til-gul) delicacies.",
            image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=600&q=80"
        },
        {
            name: "Pongal",
            region: "Tamil Nadu",
            description: "Pongal is a four-day harvest festival celebrated in Tamil Nadu dedicated to the Sun God Surya, thanking nature for a bountiful rice harvest.",
            image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80"
        }
    ],
    "2026-01-23": [
        {
            name: "Vasant Panchami",
            region: "North & East India",
            description: "Vasant Panchami marks the preliminary preparation for the arrival of spring and is dedicated to Goddess Saraswati, the deity of knowledge, music, and art.",
            image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80"
        }
    ],
    "2026-01-26": [
        {
            name: "Republic Day",
            region: "Pan-India",
            description: "Republic Day commemorates the date on which the Constitution of India came into effect in 1950, celebrating India as an independent republic with grand parades.",
            image: "https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=600&q=80"
        }
    ],
    "2026-02-15": [
        {
            name: "Maha Shivaratri",
            region: "Pan-India",
            description: "Maha Shivaratri is a solemn Hindu festival celebrated in reverence of Lord Shiva, marked by all-night vigils, fasting, meditative prayers, and offerings of Bael leaves.",
            image: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=600&q=80"
        }
    ],
    "2026-03-04": [
        {
            name: "Holi",
            region: "Pan-India",
            description: "Holi, the vibrant festival of colors, signifies the triumph of good over evil, the arrival of spring, and a joyous day to play with gulal colors and enjoy traditional sweets like gujiya.",
            image: "https://images.unsplash.com/photo-1514222709107-a180c68d72b4?auto=format&fit=crop&w=600&q=80"
        }
    ],
    "2026-03-19": [
        {
            name: "Ugadi",
            region: "Andhra Pradesh & Karnataka",
            description: "Ugadi marks New Year's Day for Andhra Pradesh, Telangana, and Karnataka. Families prepare Ugadi Pachadi, a dish blending six tastes symbolizing life's varied experiences.",
            image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80"
        },
        {
            name: "Gudi Padwa",
            region: "Maharashtra",
            description: "Gudi Padwa is the traditional Marathi New Year, marked by hoisting colorful Gudi flags decorated with neem leaves, flowers, and sugar garlands outside homes.",
            image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=600&q=80"
        }
    ],
    "2026-03-27": [
        {
            name: "Rama Navami",
            region: "Pan-India",
            description: "Rama Navami celebrates the birth of Lord Rama, the seventh incarnation of Lord Vishnu, with temple processions, devotional bhajans, and community meals.",
            image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80"
        }
    ],
    "2026-03-31": [
        {
            name: "Mahavir Jayanti",
            region: "Pan-India",
            description: "Mahavir Jayanti is the most important festival in Jainism, celebrating the birth anniversary of Lord Mahavira with grand processions, prayers, and charitable activities.",
            image: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?auto=format&fit=crop&w=600&q=80"
        }
    ],
    "2026-04-03": [
        {
            name: "Good Friday",
            region: "Pan-India",
            description: "Good Friday is observed by Christians commemorating the crucifixion of Jesus Christ through church services, prayer meetings, and quiet reflection.",
            image: "https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=600&q=80"
        }
    ],
    "2026-04-05": [
        {
            name: "Easter",
            region: "Pan-India",
            description: "Easter Sunday celebrates the resurrection of Jesus Christ, marked by joyful morning church services, family feasts, and traditional Easter egg distributions.",
            image: "https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=600&q=80"
        }
    ],
    "2026-04-14": [
        {
            name: "Baisakhi",
            region: "Punjab",
            description: "Baisakhi marks the Punjabi solar New Year and harvest festival, commemorating the creation of the Khalsa panth by Guru Gobind Singh Ji in 1699 with energetic Bhangra.",
            image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80"
        }
    ],
    "2026-04-19": [
        {
            name: "Akshaya Tritiya",
            region: "Pan-India",
            description: "Akshaya Tritiya is an auspicious day symbolizing unending luck and prosperity. People purchase gold, initiate new business ventures, and perform charitable deeds.",
            image: "https://images.unsplash.com/photo-1611591475281-8d2823228833?auto=format&fit=crop&w=600&q=80"
        }
    ],
    "2026-05-01": [
        {
            name: "Buddha Purnima",
            region: "Pan-India",
            description: "Buddha Purnima commemorates the birth, enlightenment (Nirvana), and passing away (Parinirvana) of Gautama Buddha with prayer gatherings and acts of compassion.",
            image: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?auto=format&fit=crop&w=600&q=80"
        }
    ],
    "2026-05-27": [
        {
            name: "Bakrid / Eid al-Adha",
            region: "Pan-India",
            description: "Eid al-Adha, the festival of sacrifice, is celebrated by Muslims nationwide with special morning congregation prayers, charity, and sharing festive feasts with family.",
            image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80"
        }
    ],
    "2026-06-26": [
        {
            name: "Muharram",
            region: "Pan-India",
            description: "Muharram marks the first month of the Islamic lunar calendar, observed with reverence, prayers, and solemn memorial processions.",
            image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80"
        }
    ],
    "2026-07-16": [
        {
            name: "Rath Yatra",
            region: "Odisha",
            description: "The world-famous Puri Rath Yatra features colossal wooden chariots carrying Lord Jagannath, Balabhadra, and Subhadra in a grand procession through Puri.",
            image: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=600&q=80"
        }
    ],
    "2026-08-15": [
        {
            name: "Independence Day",
            region: "Pan-India",
            description: "Independence Day marks India's independence from British rule in 1947, celebrated with flag hoisting ceremonies, patriotic parades, and cultural performances.",
            image: "https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=600&q=80"
        }
    ],
    "2026-08-26": [
        {
            name: "Onam",
            region: "Kerala",
            description: "Onam is the major annual harvest festival celebrated in Kerala. It commemorates the homecoming of legendary King Mahabali and is celebrated with grand Pookkalam (flower carpets), Vallam Kali (snake boat races), and the delicious 26-item Onasadya feast.",
            image: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?auto=format&fit=crop&w=600&q=80"
        },
        {
            name: "Janmashtami",
            region: "India",
            description: "Janmashtami celebrates the birth of Lord Krishna, the eighth avatar of Vishnu. Devotees fast, decorate elaborate Jhulas (swings), perform midnight abhishekam, and celebrate Dahi Handi sports.",
            image: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=600&q=80"
        },
        {
            name: "Milad-un-Nabi",
            region: "Pan-India",
            description: "Milad-un-Nabi observes the birth anniversary of Prophet Muhammad with devotional gatherings, prayers, and distribution of food to the needy.",
            image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=600&q=80"
        }
    ],
    "2026-09-14": [
        {
            name: "Ganesh Chaturthi",
            region: "Maharashtra & Pan-India",
            description: "Ganesh Chaturthi celebrates the arrival of Lord Ganesha to earth. Beautiful clay idols are installed in homes and pandals, worshipped with modak sweets, followed by immersion processions.",
            image: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=600&q=80"
        }
    ],
    "2026-10-11": [
        {
            name: "Navratri",
            region: "Gujarat & Pan-India",
            description: "Navratri is a nine-night festival honoring Goddess Durga's nine avatars. People fast during the day and participate in vibrant Garba and Dandiya Raas folk dances at night.",
            image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=600&q=80"
        }
    ],
    "2026-10-16": [
        {
            name: "Durga Puja",
            region: "West Bengal",
            description: "Durga Puja is Bengal's grandest festival celebrating Goddess Durga's triumph over Mahishasura. Magnificent themed pandals, dhak drumming, and Sindoor Khela showcase rich cultural heritage.",
            image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=600&q=80"
        }
    ],
    "2026-10-20": [
        {
            name: "Dussehra",
            region: "Pan-India",
            description: "Dussehra (Vijayadashami) marks the victory of Lord Rama over Ravana and Goddess Durga over the demon Mahishasura, celebrated with effigy burnings and Ramlila plays.",
            image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=600&q=80"
        }
    ],
    "2026-10-29": [
        {
            name: "Karwa Chauth",
            region: "North India",
            description: "Karwa Chauth is a traditional festival in North India where married women observe a nirjala fast from dawn to moonrise for the long life and prosperity of their husbands.",
            image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80"
        }
    ],
    "2026-11-08": [
        {
            name: "Diwali",
            region: "Pan-India",
            description: "Diwali, the grand festival of lights, symbolizes the victory of light over darkness. Homes are illuminated with diyas, decorated with colorful rangolis, and celebrated with Lakshmi Puja.",
            image: "https://images.unsplash.com/photo-1514222709107-a180c68d72b4?auto=format&fit=crop&w=600&q=80"
        }
    ],
    "2026-11-09": [
        {
            name: "Govardhan Puja",
            region: "North India",
            description: "Govardhan Puja is celebrated a day after Diwali, commemorating Lord Krishna lifting the Govardhan mountain to protect Vrindavan villagers from torrential rains.",
            image: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?auto=format&fit=crop&w=600&q=80"
        }
    ],
    "2026-11-11": [
        {
            name: "Bhai Dooj",
            region: "Pan-India",
            description: "Bhai Dooj celebrates the sacred love between brothers and sisters. Sisters apply a tilak on their brothers' foreheads and pray for their long life and happiness.",
            image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80"
        }
    ],
    "2026-11-24": [
        {
            name: "Guru Nanak Jayanti",
            region: "Punjab & Pan-India",
            description: "Guru Nanak Gurpurab marks the birth anniversary of Guru Nanak Dev Ji, founder of Sikhism. Celebrations feature Prabhat Pheris, Akhand Path readings, and community Langar feasts.",
            image: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?auto=format&fit=crop&w=600&q=80"
        }
    ],
    "2026-12-25": [
        {
            name: "Christmas",
            region: "Pan-India",
            description: "Christmas celebrates the birth of Jesus Christ. People decorate Christmas trees, attend midnight church services, exchange gifts, and enjoy festive family dinners.",
            image: "https://images.unsplash.com/photo-1543589077-47d51606c1bf?auto=format&fit=crop&w=600&q=80"
        }
    ]
};

// ================= CALENDAR STATE & LOGIC =================
const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

// Initial state set to August 2026, date 26 as specified in reference example
let currentYear = 2026;
let currentMonth = 7; // August (0-indexed)
let selectedYear = 2026;
let selectedMonth = 7;
let selectedDay = 26;

// DOM Elements
const monthTitleEl = document.getElementById("calendar-month-title");
const calendarDaysEl = document.getElementById("calendar-days");
const prevMonthBtn = document.getElementById("prev-month-btn");
const nextMonthBtn = document.getElementById("next-month-btn");
const selectedDateDisplayEl = document.getElementById("selected-date-display");
const festivalListEl = document.getElementById("festival-list");

// Initialize Calendar on Load
document.addEventListener("DOMContentLoaded", () => {
    initCalendar();
});

function initCalendar() {
    renderCalendar(currentYear, currentMonth);
    updateFestivalDetails();

    prevMonthBtn.addEventListener("click", () => {
        navigateMonth(-1);
    });

    nextMonthBtn.addEventListener("click", () => {
        navigateMonth(1);
    });
}

/**
 * Renders the calendar grid for a given year and month
 */
function renderCalendar(year, month) {
    // Update Header Text (e.g. "August")
    monthTitleEl.textContent = monthNames[month];

    // Clear previous cells
    calendarDaysEl.innerHTML = "";

    // Calculate dates
    const firstDayIndex = new Date(year, month, 1).getDay(); // Day of week for 1st of month (0 = Sun, 6 = Sat)
    const daysInMonth = new Date(year, month + 1, 0).getDate(); // Total days in current month

    // Render empty filler cells for alignment before the 1st day of the month
    for (let i = 0; i < firstDayIndex; i++) {
        const emptyCell = document.createElement("div");
        emptyCell.className = "day-cell empty-cell";
        calendarDaysEl.appendChild(emptyCell);
    }

    // Render day cells for current month
    for (let day = 1; day <= daysInMonth; day++) {
        const dayCell = document.createElement("div");
        dayCell.className = "day-cell";
        dayCell.textContent = day;

        const dateKey = formatDateKey(year, month, day);

        // Indicate if day has a recorded festival
        if (festivals[dateKey] && festivals[dateKey].length > 0) {
            dayCell.classList.add("has-festival");
        }

        // Apply selected circular highlight if this matches selected date
        if (year === selectedYear && month === selectedMonth && day === selectedDay) {
            dayCell.classList.add("selected");
        }

        // Add Click listener for date selection
        dayCell.addEventListener("click", () => {
            selectDate(year, month, day);
        });

        calendarDaysEl.appendChild(dayCell);
    }
}

/**
 * Navigates to previous or next month
 */
function navigateMonth(direction) {
    currentMonth += direction;

    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    } else if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }

    // Check month selection rule:
    // Keep currently selected date if it belongs to this month/year,
    // otherwise select the 1st of the newly opened month.
    if (selectedYear === currentYear && selectedMonth === currentMonth) {
        // Keep current selectedDay
    } else {
        selectedYear = currentYear;
        selectedMonth = currentMonth;
        selectedDay = 1;
    }

    renderCalendar(currentYear, currentMonth);
    updateFestivalDetails();
}

/**
 * Handles selecting an individual date
 */
function selectDate(year, month, day) {
    selectedYear = year;
    selectedMonth = month;
    selectedDay = day;

    renderCalendar(currentYear, currentMonth);
    updateFestivalDetails();
}

/**
 * Formats YYYY, Month (0-indexed), Day into "YYYY-MM-DD" string key
 */
function formatDateKey(year, month, day) {
    const formattedMonth = String(month + 1).padStart(2, "0");
    const formattedDay = String(day).padStart(2, "0");
    return `${year}-${formattedMonth}-${formattedDay}`;
}

/**
 * Updates the FESTIVAL DETAILS SECTION on the LEFT SIDE
 */
function updateFestivalDetails() {
    const dateKey = formatDateKey(selectedYear, selectedMonth, selectedDay);
    const monthName = monthNames[selectedMonth];
    
    // Update Header (e.g. "26 August 2026")
    selectedDateDisplayEl.textContent = `${selectedDay} ${monthName} ${selectedYear}`;

    // Clear previous cards
    festivalListEl.innerHTML = "";

    const festivalData = festivals[dateKey];

    if (festivalData && festivalData.length > 0) {
        festivalData.forEach(festival => {
            const card = document.createElement("article");
            card.className = "festival-card";

            let imageHtml = "";
            if (festival.image) {
                imageHtml = `
                    <div class="festival-image-container">
                        <img src="${festival.image}" alt="${festival.name}" class="festival-image" loading="lazy" onerror="this.style.display='none'">
                    </div>
                `;
            }

            card.innerHTML = `
                <div class="festival-card-header">
                    <h3 class="festival-name">${festival.name}</h3>
                    <span class="festival-region">${festival.region}</span>
                </div>
                ${imageHtml}
                <p class="festival-description">${festival.description}</p>
            `;

            festivalListEl.appendChild(card);
        });
    } else {
        // Fallback message when no festival exists for selected date
        const noFestivalEl = document.createElement("div");
        noFestivalEl.className = "no-festival-message";
        noFestivalEl.textContent = "No major Indian festival is associated with this date.";
        festivalListEl.appendChild(noFestivalEl);
    }
}
