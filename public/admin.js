"use strict";

const STORAGE_KEYS = {
    session: "ppowAdminLoggedIn_v6",
    tours: "ppowAdminPackages_v6",
    guests: "ppowGuestInformation_v6",
    hotels: "ppowHotelAccommodations_v6",
    inquiries: "ppowInquiries_v6",
};

const DEFAULT_TOURS = [
    {
        id: "t-1",
        category: "Tour Only",
        name: "Underground River Tour",
        destination: "Puerto Princesa",
        price: 2800,
        enabled: true,
        description:
            "Subterranean River National Park with licensed guide, boat transfer, and buffet lunch.",
        photos: ["puerto-princesa-underground-river.jpg"],
    },
    {
        id: "t-2",
        category: "Tour Only",
        name: "Honda Bay Island Hopping",
        destination: "Puerto Princesa",
        price: 2300,
        enabled: true,
        description:
            "Cowrie Island, Luli Island, and Starfish Island boat tour.",
        photos: ["puerto-princesa-honda-bay.jpg"],
    },
    {
        id: "t-3",
        category: "Customized Trip",
        name: "Custom Palawan 4D3N Package",
        destination: "Palawan",
        price: 6500,
        enabled: true,
        description:
            "Flexible itinerary with private van transfers and hotel accommodation options.",
        photos: ["customize-pic.jpg"],
    },
    {
        id: "t-4",
        category: "Local Destination",
        name: "El Nido Island Hopping Tour A",
        destination: "El Nido",
        price: 1600,
        enabled: true,
        description:
            "Big Lagoon, Secret Lagoon, and Shimizu Island full-day boat tour.",
        photos: ["el-nido-tour-a.png"],
    },
    {
        id: "t-5",
        category: "Beyond the Philippines",
        name: "Seoul & Nami Island Getaway",
        destination: "South Korea",
        price: 24500,
        enabled: true,
        description:
            "4D3N international group tour with airport transfers and city guide.",
        photos: ["discover.jpg"],
    },
];

const DEFAULT_GUESTS = [
    {
        Id: 1,
        Fullname: "Maria Santos",
        Birthdate: "1996-04-14",
        Email: "maria.santos@email.com",
        Contact_no: "0917-410-2219",
        Passport_no: "P8912345B",
        Flight_no: "5J-637",
        Flight_photo: "maria_flight_5j637.jpg",
        Valid_id: "Philippine Passport",
        Status: "Confirmed",
        Bookinginformation_id: 101,
        category: "Tour Only",
        tourPackage: "Underground River Tour",
        destination: "Puerto Princesa",
        hotelName: "Puerto Princesa Bayfront Hotel",
        hotelRoom: "Deluxe Twin Room (3D2N)",
        guests: 3,
        bookingDate: "Nov 25, 2026",
        amount: 8400,
        paymentMethod: "GCash",
    },
    {
        Id: 2,
        Fullname: "Juan Dela Cruz",
        Birthdate: "1992-09-21",
        Email: "juan.dc@email.com",
        Contact_no: "0918-882-1044",
        Passport_no: "P5521098A",
        Flight_no: "PR-2785",
        Flight_photo: "juan_flight_pr2785.jpg",
        Valid_id: "UMID / Driver License",
        Status: "Pending",
        Bookinginformation_id: 102,
        category: "Customized Trip",
        tourPackage: "Custom Palawan 4D3N Package",
        destination: "Palawan",
        hotelName: "El Nido Lagoon Cove Resort",
        hotelRoom: "Superior Lagoon View (4D3N)",
        guests: 2,
        bookingDate: "Nov 22, 2026",
        amount: 13000,
        paymentMethod: "Bank Transfer",
    },
    {
        Id: 3,
        Fullname: "Ana Reyes",
        Birthdate: "1998-11-05",
        Email: "ana.reyes@email.com",
        Contact_no: "0920-334-9901",
        Passport_no: "P3412987C",
        Flight_no: "Z2-422",
        Flight_photo: "ana_flight_z2422.jpg",
        Valid_id: "National ID (PhilSys)",
        Status: "Processing",
        Bookinginformation_id: 103,
        category: "Local Destination",
        tourPackage: "El Nido Island Hopping Tour A",
        destination: "El Nido",
        hotelName: "Port Barton Coastal Cottages",
        hotelRoom: "Garden Bungalow (3D2N)",
        guests: 4,
        bookingDate: "Nov 18, 2026",
        amount: 35600,
        paymentMethod: "GCash",
    },
    {
        Id: 4,
        Fullname: "Carlos Mendoza",
        Birthdate: "1989-02-19",
        Email: "carlos.m@email.com",
        Contact_no: "0915-770-4820",
        Passport_no: "P9011223D",
        Flight_no: "KE-624",
        Flight_photo: "carlos_flight_ke624.jpg",
        Valid_id: "Philippine Passport",
        Status: "Confirmed",
        Bookinginformation_id: 104,
        category: "Beyond the Philippines",
        tourPackage: "Seoul & Nami Island Getaway",
        destination: "South Korea",
        hotelName: "Myeongdong Central Stay Hotel",
        hotelRoom: "Standard Double Room (4D3N)",
        guests: 2,
        bookingDate: "Nov 12, 2026",
        amount: 49000,
        paymentMethod: "Credit Card",
    },
];

const DEFAULT_HOTELS = [
    {
        id: "h-1",
        hotel: "Puerto Princesa Bayfront Hotel",
        location: "Puerto Princesa",
        room: "Deluxe Twin / Family Room",
        rate: 3200,
        enabled: true,
        companyPic: "logo_travel_and_tour.jpg",
        bedPic: "customize-pic.jpg",
    },
    {
        id: "h-2",
        hotel: "El Nido Lagoon Cove Resort",
        location: "El Nido",
        room: "Superior Lagoon View",
        rate: 4500,
        enabled: true,
        companyPic: "discover.jpg",
        bedPic: "portbarton.jpg",
    },
    {
        id: "h-3",
        hotel: "Port Barton Coastal Cottages",
        location: "Port Barton",
        room: "Garden Bungalow",
        rate: 2600,
        enabled: true,
        companyPic: "puerto-princesa-honda-bay.jpg",
        bedPic: "puerto-princesa-underground-river.jpg",
    },
];

const DEFAULT_INQUIRIES = [
    {
        id: "inq-1",
        name: "Juan Dela Cruz",
        contact: "juan.dc@email.com",
        message:
            "Can you recommend a 3-day Palawan family tour with private airport pick-up, child-friendly boat transfers in Honda Bay, and flexible meal options for senior citizens?",
        date: "Nov 25, 2026",
    },
    {
        id: "inq-2",
        name: "Maria Santos",
        contact: "maria.santos@email.com",
        message:
            "Is the Underground River booking rebookable if weather changes or coast guard suspends sea travel on our scheduled morning slot?",
        date: "Nov 22, 2026",
    },
    {
        id: "inq-3",
        name: "Carlos Mendoza",
        contact: "carlos.m@email.com",
        message:
            "Do you offer cooperative group discounts for 10 guests traveling together next month including hotel accommodation and van transfers?",
        date: "Nov 19, 2026",
    },
];

const DESTINATIONS_DATA = [
    {
        name: "Palawan",
        bookingsCount: 523,
        share: 88,
        color: "#2563eb",
        type: "Local Destination",
        image: "puerto-princesa-underground-river.jpg",
        note: "Underground River, Honda Bay, El Nido & Port Barton",
    },
    {
        name: "Puerto Princesa",
        bookingsCount: 412,
        share: 72,
        color: "#059669",
        type: "Local Destination",
        image: "puerto-princesa-honda-bay.jpg",
        note: "City tours, firefly watching & island hopping",
    },
    {
        name: "Port Barton",
        bookingsCount: 364,
        share: 62,
        color: "#0f766e",
        type: "Local Destination",
        image: "portbarton.jpg",
        note: "White sand beaches, turtle sanctuary & private island stops",
    },
    {
        name: "South Korea & Japan",
        bookingsCount: 198,
        share: 45,
        color: "#d97706",
        type: "Beyond the Philippines",
        image: "discover.jpg",
        note: "Seasonal international tour packages",
    },
];

let currentTourCategoryFilter = "Tour Only";
let currentBookingSubTab = "guests";
let currentDestFilter = "All";
const MAX_PACKAGE_PICS = 10;
const MAX_ITINERARY_DAYS = 30;
let stagedPics = []; // {kind:'existing', id, url} or {kind:'new', file, preview}
let draftItinerary = []; // {title, description}
let stagedHotelCompanyPic = "";
let stagedHotelBedPic = "";

const expandedInquiryIds = new Set();
const expandedGuestDetailsIds = new Set();

function readLS(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
}

function writeLS(key, val) {
    try {
        localStorage.setItem(key, JSON.stringify(val));
    } catch (err) {
        console.error("Storage error:", err);
    }
}

/* Tour packages now come from MySQL (/laravel-e-commerce/public/api/packages).
   toursCache keeps the dashboard and table code working. */
let toursCache = [];
let countriesCache = [];

function getTours() {
    return toursCache;
}

function escHtml(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

const SERVER_DOWN_MSG =
    "Server error. Open this page from http://localhost/tour_management/admin.html with XAMPP running.";

/* Reads the server reply. If it is not JSON (a PHP warning or error),
   the first part of that text is shown so the real cause is visible. */
async function readJson(res) {
    const text = await res.text();
    try {
        return JSON.parse(text);
    } catch {
        const plain = text
            .replace(/<[^>]+>/g, " ")
            .replace(/\s+/g, " ")
            .trim();
        console.error("Server reply was not JSON:", text);
        return {
            success: false,
            message: "Server returned an error: " + plain.slice(0, 300),
        };
    }
}

async function apiGet(url) {
    try {
        const res = await fetch(url, { cache: "no-store" });
        return await readJson(res);
    } catch (err) {
        console.error("API error:", err);
        return { success: false, message: SERVER_DOWN_MSG };
    }
}

async function apiPost(url, body) {
    try {
        const res = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        });
        return await readJson(res);
    } catch (err) {
        console.error("API error:", err);
        return { success: false, message: SERVER_DOWN_MSG };
    }
}

async function apiPostForm(url, formData) {
    try {
        const res = await fetch(url, { method: "POST", body: formData });
        return await readJson(res);
    } catch (err) {
        console.error("API error:", err);
        return { success: false, message: SERVER_DOWN_MSG };
    }
}

async function loadPackages() {
    const data = await apiGet("/laravel-e-commerce/public/api/packages");
    if (!data.success) {
        console.warn(data.message);
        return;
    }
    toursCache = data.packages.map((p) => {
        const images = Array.isArray(p.images) ? p.images : [];
        return {
            id: String(p.id),
            category: p.category,
            name: p.name,
            location: p.location || "",
            country_id: p.country_id ? String(p.country_id) : "",
            country_name: p.country_name || "",
            destination:
                p.category === "Beyond the Philippines"
                    ? p.country_name || "-"
                    : p.location || "-",
            price: Number(p.price),
            description: p.description || "",
            enabled: Boolean(p.enabled),
            inclusions: Array.isArray(p.inclusions) ? p.inclusions : [],
            exclusions: Array.isArray(p.exclusions) ? p.exclusions : [],
            itinerary: Array.isArray(p.itinerary) ? p.itinerary : [],
            images,
            photos: images.map((img) => img.url),
        };
    });
}

async function loadCountries() {
    const data = await apiGet("/laravel-e-commerce/public/api/countries");
    countriesCache = data.success ? data.countries : [];
    const sel = document.getElementById("tourCountrySelect");
    if (!sel) return;
    const keep = sel.value;
    sel.innerHTML =
        `<option value="">-- Choose country --</option>` +
        countriesCache
            .map((c) => `<option value="${c.id}">${escHtml(c.name)}</option>`)
            .join("");
    sel.value = keep;
}

function splitLines(text) {
    return String(text || "")
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean);
}

function syncItineraryDaysSelect() {
    const sel = document.getElementById("itineraryDaysSelect");
    const label = document.getElementById("itineraryNightsLabel");
    const n = draftItinerary.length;
    if (sel) sel.value = String(n);
    if (label) {
        label.textContent = `${n} Day${n === 1 ? "" : "s"} / ${Math.max(n - 1, 0)} Night${n - 1 === 1 ? "" : "s"}`;
    }
}

function populateItineraryDaysSelect() {
    const sel = document.getElementById("itineraryDaysSelect");
    if (!sel) return;
    let opts = '<option value="0">-- Select number of days --</option>';
    for (let d = 1; d <= MAX_ITINERARY_DAYS; d++) {
        opts += `<option value="${d}">${d} Day${d === 1 ? "" : "s"} / ${d - 1} Night${d - 1 === 1 ? "" : "s"}</option>`;
    }
    sel.innerHTML = opts;
}

function renderDraftLists() {
    const itEl = document.getElementById("itineraryList");
    if (itEl) {
        itEl.innerHTML = draftItinerary
            .map(
                (d, i) => `
          <div class="day-row">
            <div class="day-label">Day ${i + 1}</div>
            <div class="day-fields">
              <input type="text" data-list="itt" data-idx="${i}"
                value="${escHtml(d.title)}" placeholder="Day title, e.g. Arrival in Osaka" />
              <textarea rows="3" data-list="itd" data-idx="${i}"
                placeholder="One detail per line. Each line shows as a bullet.">${escHtml(d.description)}</textarea>
            </div>
          </div>`,
            )
            .join("");
    }
    syncItineraryDaysSelect();
}

function resetTourForm() {
    document.getElementById("tourCrudForm")?.reset();
    document.getElementById("editingTourId").value = "";
    document.getElementById("tourFormHeading").textContent =
        "Add New Tour Package";
    document.getElementById("cancelTourEditBtn").hidden = true;
    stagedPics = [];
    document.getElementById("tourInclusionsInput").value = "";
    document.getElementById("tourExclusionsInput").value = "";
    draftItinerary = [];
    renderDraftLists();
    renderTourFivePicsPreview();
}

/* Beyond the Philippines uses a country dropdown; the others use a text destination */
function updateTourFormFields() {
    const isBtP = currentTourCategoryFilter === "Beyond the Philippines";
    const cf = document.getElementById("countryField");
    const df = document.getElementById("destField");
    if (cf) cf.hidden = !isBtP;
    if (df) df.hidden = isBtP;
}

function getGuests() {
    const data = readLS(STORAGE_KEYS.guests, null);
    if (!Array.isArray(data) || data.length === 0) {
        writeLS(STORAGE_KEYS.guests, DEFAULT_GUESTS);
        return [...DEFAULT_GUESTS];
    }
    return data;
}

function getHotels() {
    const data = readLS(STORAGE_KEYS.hotels, null);
    if (!Array.isArray(data) || data.length === 0) {
        writeLS(STORAGE_KEYS.hotels, DEFAULT_HOTELS);
        return [...DEFAULT_HOTELS];
    }
    return data.map((item) => ({
        ...item,
        enabled: item.enabled !== false,
    }));
}

function getInquiries() {
    const data = readLS(STORAGE_KEYS.inquiries, null);
    if (!Array.isArray(data) || data.length === 0) {
        writeLS(STORAGE_KEYS.inquiries, DEFAULT_INQUIRIES);
        return [...DEFAULT_INQUIRIES];
    }
    return data;
}

function formatPeso(n) {
    return "\u20B1" + Number(n || 0).toLocaleString("en-PH");
}

function statusBadgeClass(status) {
    const s = String(status || "Pending").toLowerCase();
    if (s === "confirmed" || s === "approved" || s === "enabled")
        return "badge-confirmed";
    if (s === "processing") return "badge-processing";
    if (s === "disabled") return "badge-disabled";
    return "badge-pending";
}

function renderStatusDot(enabled) {
    const isOn = Boolean(enabled);
    return `
    <span class="status-dot-wrap" title="${isOn ? "Enabled" : "Disabled"}">
      <i class="status-dot ${isOn ? "is-enabled" : "is-disabled"}"></i>
      <span>${isOn ? "Enabled" : "Disabled"}</span>
    </span>
  `;
}

function fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

function renderTourFivePicsPreview() {
    const countEl = document.getElementById("tourFivePicsCount");
    const stripEl = document.getElementById("tourFivePicsPreview");
    if (countEl)
        countEl.textContent = `${stagedPics.length} / ${MAX_PACKAGE_PICS} pics`;
    if (!stripEl) return;

    stripEl.innerHTML = stagedPics
        .map((pic, i) => {
            const src = pic.kind === "existing" ? pic.url : pic.preview;
            return `
      <div class="pic-thumb-wrap">
        <img src="${escHtml(src)}" alt="Package picture" class="pic-thumb-item" onerror="this.src='discover.jpg'">
        <button type="button" class="pic-remove-btn" data-remove-pic="${i}" title="Remove picture">&times;</button>
      </div>`;
        })
        .join("");
}

function renderHotelPicPreviews() {
    const compEl = document.getElementById("hotelCompanyPicPreview");
    const bedEl = document.getElementById("hotelBedPicPreview");

    if (compEl) {
        compEl.innerHTML = stagedHotelCompanyPic
            ? `<img src="${stagedHotelCompanyPic}" alt="Company picture" onerror="this.src='logo_travel_and_tour.jpg'">`
            : "";
    }
    if (bedEl) {
        bedEl.innerHTML = stagedHotelBedPic
            ? `<img src="${stagedHotelBedPic}" alt="Bed picture" onerror="this.src='customize-pic.jpg'">`
            : "";
    }
}

function syncTourCategorySelection(category) {
    const validCategories = [
        "Tour Only",
        "Customized Trip",
        "Local Destination",
        "Beyond the Philippines",
    ];
    currentTourCategoryFilter = validCategories.includes(category)
        ? category
        : "Tour Only";

    document.querySelectorAll("#tourCategoryTabs .pill-tab").forEach((tab) => {
        tab.classList.toggle(
            "active",
            tab.dataset.tourCat === currentTourCategoryFilter,
        );
    });

    document
        .querySelectorAll('.nav-subitem[data-view="tours"]')
        .forEach((sub) => {
            sub.classList.toggle(
                "active",
                sub.dataset.category === currentTourCategoryFilter,
            );
        });

    const labelEl = document.getElementById("activeTourCategoryLabel");
    if (labelEl) {
        labelEl.textContent = currentTourCategoryFilter;
    }

    updateTourFormFields();
}

function switchView(viewName) {
    document
        .querySelectorAll(".dashboard-main, .sub-module-view")
        .forEach((sec) => {
            sec.hidden = sec.id !== `view-${viewName}`;
        });

    document.querySelectorAll(".nav-item[data-view]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.view === viewName);
    });

    document.getElementById("adminSidebar")?.classList.remove("mobile-open");
    renderAllSubViews();
}

function setAuthUnlocked(unlocked) {
    const gate = document.getElementById("adminAuthGate");
    const shell = document.getElementById("adminShell");
    writeLS(STORAGE_KEYS.session, Boolean(unlocked));

    if (gate) gate.hidden = Boolean(unlocked);
    if (shell) shell.hidden = !unlocked;

    if (unlocked) {
        renderDashboard();
        renderAllSubViews();
    }
}

/* =========================================================
   CHARTS
========================================================= */
function renderBookingLineChart(rangeMode = "6m") {
    const wrap = document.getElementById("bookingLineChartWrap");
    if (!wrap) return;

    const datasets = {
        "6m": {
            labels: ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
            bookings: [180, 330, 290, 395, 480, 580],
            earnings: [270, 440, 395, 515, 610, 710],
        },
        "3m": {
            labels: ["Sep", "Oct", "Nov"],
            bookings: [395, 480, 580],
            earnings: [515, 610, 710],
        },
        ytd: {
            labels: ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
            bookings: [210, 355, 320, 430, 510, 625],
            earnings: [300, 465, 420, 540, 645, 750],
        },
    };

    const d = datasets[rangeMode] || datasets["6m"];
    const width = 560;
    const height = 220;
    const padL = 44;
    const padR = 20;
    const padT = 16;
    const padB = 30;
    const maxVal = 800;

    const plotW = width - padL - padR;
    const plotH = height - padT - padB;
    const stepX = d.labels.length > 1 ? plotW / (d.labels.length - 1) : plotW;

    const toX = (idx) => padL + idx * stepX;
    const toY = (val) =>
        padT + plotH - (Math.min(val, maxVal) / maxVal) * plotH;

    let gridSvg = "";
    [0, 200, 400, 600, 800].forEach((tick) => {
        const y = toY(tick);
        gridSvg += `<line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" stroke="#e5e7eb" stroke-dasharray="4 4"/>`;
        gridSvg += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#6b7280">${tick}</text>`;
    });

    const xLabelsSvg = d.labels
        .map(
            (lbl, i) =>
                `<text x="${toX(i)}" y="${height - 8}" text-anchor="middle" font-size="11.5" fill="#4b5563">${lbl}</text>`,
        )
        .join("");

    const earnPts = d.earnings.map((v, i) => `${toX(i)},${toY(v)}`).join(" ");
    const bookPts = d.bookings.map((v, i) => `${toX(i)},${toY(v)}`).join(" ");

    const earnDots = d.earnings
        .map(
            (v, i) =>
                `<circle cx="${toX(i)}" cy="${toY(v)}" r="4" fill="#059669"/>`,
        )
        .join("");
    const bookDots = d.bookings
        .map(
            (v, i) =>
                `<circle cx="${toX(i)}" cy="${toY(v)}" r="4" fill="#2563eb"/>`,
        )
        .join("");

    wrap.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Booking and earnings overview">
      ${gridSvg}
      ${xLabelsSvg}
      <polyline fill="none" stroke="#059669" stroke-width="2.5" points="${earnPts}"/>
      <polyline fill="none" stroke="#2563eb" stroke-width="2.5" points="${bookPts}"/>
      ${earnDots}
      ${bookDots}
    </svg>
  `;
}

function renderPaymentDonut(period = "month") {
    const wrap = document.getElementById("paymentDonutWrap");
    const listEl = document.getElementById("paymentBreakdownList");
    if (!wrap || !listEl) return;

    const slices =
        period === "quarter"
            ? [
                  { label: "GCash", pct: 48, color: "#2563eb" },
                  { label: "Bank Transfer", pct: 28, color: "#059669" },
                  { label: "Credit Card", pct: 15, color: "#d97706" },
                  { label: "Others", pct: 9, color: "#4f46e5" },
              ]
            : [
                  { label: "GCash", pct: 45, color: "#2563eb" },
                  { label: "Bank Transfer", pct: 30, color: "#059669" },
                  { label: "Credit Card", pct: 15, color: "#d97706" },
                  { label: "Others", pct: 10, color: "#4f46e5" },
              ];

    const totalPeso = getGuests().reduce(
        (sum, g) => sum + Number(g.amount || 0),
        0,
    );

    const cx = 75;
    const cy = 75;
    const r = 52;
    const circumference = 2 * Math.PI * r;
    let offsetAcc = 0;

    const circlesSvg = slices
        .map((s) => {
            const dash = (s.pct / 100) * circumference;
            const seg = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${s.color}" stroke-width="16" stroke-dasharray="${dash} ${circumference}" stroke-dashoffset="${-offsetAcc}" transform="rotate(-90 ${cx} ${cy})"/>`;
            offsetAcc += dash;
            return seg;
        })
        .join("");

    wrap.innerHTML = `
    <svg viewBox="0 0 150 150" role="img" aria-label="Payment overview">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#f3f4f6" stroke-width="16"/>
      ${circlesSvg}
      <text x="${cx}" y="${cy - 3}" text-anchor="middle" font-size="13" font-weight="800" fill="#111827">${formatPeso(totalPeso)}</text>
      <text x="${cx}" y="${cy + 13}" text-anchor="middle" font-size="9.5" fill="#6b7280">Total Earnings</text>
    </svg>
  `;

    listEl.innerHTML = slices
        .map(
            (s) => `
      <li class="payment-legend-item">
        <span class="payment-legend-left">
          <i class="payment-legend-dot" style="background:${s.color}"></i>
          <span>${s.label}</span>
        </span>
        <strong>${s.pct}%</strong>
      </li>
    `,
        )
        .join("");
}

/* =========================================================
   DASHBOARD OVERVIEW RENDER
========================================================= */
function renderDashboard() {
    const tours = getTours();
    const guests = getGuests();
    const inquiries = getInquiries();

    const activeTours = tours.filter((t) => t.enabled);
    const totalEarnings = guests.reduce(
        (acc, item) => acc + Number(item.amount || 0),
        0,
    );
    const pendingItems = guests.filter((g) => g.Status === "Pending");

    const currentMonthShort = new Date().toLocaleDateString("en-US", {
        month: "short",
    });
    const thisMonthBookings = guests.filter((g) =>
        String(g.bookingDate || "")
            .toLowerCase()
            .includes(currentMonthShort.toLowerCase()),
    ).length;

    const beyondCount =
        tours.filter(
            (t) => t.category === "Beyond the Philippines" && t.enabled,
        ).length +
        guests.filter((g) => g.category === "Beyond the Philippines").length;

    const localCount =
        tours.filter((t) => t.category === "Local Destination" && t.enabled)
            .length +
        guests.filter((g) => g.category === "Local Destination").length;

    const customizedCount =
        tours.filter((t) => t.category === "Customized Trip" && t.enabled)
            .length +
        guests.filter((g) => g.category === "Customized Trip").length;

    const tourOnlyCount =
        tours.filter((t) => t.category === "Tour Only" && t.enabled).length +
        guests.filter((g) => g.category === "Tour Only").length;

    document.getElementById("kpiTotalCustomers").textContent = (
        1241 + guests.length
    ).toLocaleString("en-PH");
    document.getElementById("kpiTotalBookings").textContent = (
        374 + guests.length
    ).toLocaleString("en-PH");
    document.getElementById("kpiTotalEarnings").textContent = formatPeso(
        679950 + totalEarnings,
    );
    document.getElementById("kpiTotalTours").textContent = String(
        37 + activeTours.length,
    );

    document.getElementById("kpiCountBeyond").textContent = String(beyondCount);
    document.getElementById("kpiCountLocal").textContent = String(localCount);
    document.getElementById("kpiCountCustomized").textContent =
        String(customizedCount);
    document.getElementById("kpiCountTourOnly").textContent =
        String(tourOnlyCount);

    const monthEl = document.getElementById("bookingsThisMonthValue");
    if (monthEl)
        monthEl.textContent = String(thisMonthBookings || guests.length);

    const badgeEl = document.getElementById("notifBadgeCount");
    const notifList = document.getElementById("notifList");
    if (badgeEl) badgeEl.textContent = String(pendingItems.length);
    if (notifList) {
        notifList.innerHTML =
            pendingItems.length > 0
                ? pendingItems
                      .map(
                          (p) =>
                              `<li><strong>${p.Fullname}</strong> &mdash; ${p.tourPackage || p.category} (${p.destination})</li>`,
                      )
                      .join("")
                : "<li>No pending guest records right now.</li>";
    }

    const topDestEl = document.getElementById("topDestinationsList");
    if (topDestEl) {
        topDestEl.innerHTML = DESTINATIONS_DATA.slice(0, 3)
            .map(
                (d) => `
        <div class="top-dest-item">
          <img src="${d.image}" alt="${d.name}" onerror="this.src='discover.jpg'">
          <div class="top-dest-meta">
            <strong>${d.name}</strong>
            <span>${d.bookingsCount} Bookings</span>
            <div class="dest-progress-track">
              <div class="dest-progress-fill" style="width:${d.share}%; background:${d.color};"></div>
            </div>
          </div>
        </div>
      `,
            )
            .join("");
    }

    const recentBookTbody = document.getElementById("recentBookingsTbody");
    if (recentBookTbody) {
        recentBookTbody.innerHTML = guests
            .slice(0, 5)
            .map(
                (g) => `
        <tr>
          <td>#${g.Id}</td>
          <td><strong>${g.Fullname}</strong></td>
          <td>${g.tourPackage || g.category || "Tour Only"}</td>
          <td>${g.destination || "Puerto Princesa"}</td>
          <td>${g.Bookinginformation_id}</td>
          <td><span class="badge-pill ${statusBadgeClass(g.Status)}">${g.Status}</span></td>
        </tr>
      `,
            )
            .join("");
    }

    const recentInqTbody = document.getElementById("recentInquiriesTbody");
    if (recentInqTbody) {
        recentInqTbody.innerHTML = inquiries
            .slice(0, 4)
            .map((q, idx) => {
                const isOpen = expandedInquiryIds.has(`dash-${q.id}`);
                return `
          <tr>
            <td>${idx + 1}.</td>
            <td><strong>${q.name}</strong></td>
            <td class="${isOpen ? "msg-cell-expanded" : "msg-cell-clamped"}">${q.message}</td>
            <td>
              <button
                type="button"
                class="arrow-expand-btn ${isOpen ? "is-open" : ""}"
                data-toggle-inq="dash-${q.id}"
                title="Expand or collapse message"
                aria-label="Toggle message"
              >&#9662;</button>
            </td>
            <td>${q.date}</td>
          </tr>
        `;
            })
            .join("");
    }

    renderBookingLineChart(
        document.getElementById("overviewRangeSelect")?.value || "6m",
    );
    renderPaymentDonut(
        document.getElementById("paymentPeriodSelect")?.value || "month",
    );
}

/* =========================================================
   TOURS CRUD (ATTACH 5PICS ACROSS ALL CATEGORIES)
========================================================= */
function renderToursCrud() {
    const tbody = document.getElementById("toursCrudTbody");
    if (!tbody) return;

    const q = (document.getElementById("tourSearchInput")?.value || "")
        .trim()
        .toLowerCase();
    const list = getTours().filter((t) => {
        const catOk = t.category === currentTourCategoryFilter;
        const qOk =
            !q ||
            t.name.toLowerCase().includes(q) ||
            t.destination.toLowerCase().includes(q) ||
            t.category.toLowerCase().includes(q);
        return catOk && qOk;
    });

    tbody.innerHTML =
        list.length > 0
            ? list
                  .map((t) => {
                      const pics = t.photos.slice(0, MAX_PACKAGE_PICS);
                      const thumbsHtml = pics.length
                          ? `
                <div class="table-thumb-row">
                  ${pics
                      .slice(0, 3)
                      .map(
                          (src) =>
                              `<img src="${escHtml(src)}" alt="${escHtml(t.name)}" class="table-thumb-img" onerror="this.src='discover.jpg'">`,
                      )
                      .join("")}
                  <span class="table-thumb-more">${pics.length}/${MAX_PACKAGE_PICS}</span>
                </div>
              `
                          : `<span style="color:#9ca3af;font-size:11.5px;">0/${MAX_PACKAGE_PICS} pics</span>`;

                      return `
            <tr class="${t.enabled ? "" : "row-disabled"}">
              <td>
                <strong>${escHtml(t.name)}</strong>
                <br><small style="color:#6b7280">${escHtml(t.description)}</small>
              </td>
              <td>${thumbsHtml}</td>
              <td>${escHtml(t.destination)}</td>
              <td><strong>${formatPeso(t.price)}</strong></td>
              <td>${renderStatusDot(t.enabled)}</td>
              <td>
                <div class="action-mini-group">
                  <button type="button" class="mini-btn-edit" data-edit-tour="${t.id}">Edit</button>
                  <button type="button" class="mini-btn-delete" data-delete-tour="${t.id}">Delete</button>
                  <button
                    type="button"
                    class="${t.enabled ? "mini-btn-toggle-disable" : "mini-btn-toggle-enable"}"
                    data-toggle-tour="${t.id}"
                  >
                    ${t.enabled ? "Disable" : "Enable"}
                  </button>
                </div>
              </td>
            </tr>
          `;
                  })
                  .join("")
            : `<tr><td colspan="6" style="color:#6b7280">No tour packages found under <strong>${currentTourCategoryFilter}</strong>.</td></tr>`;
}

/* =========================================================
   GUEST INFORMATION MODULE (WITH EXPANDABLE CUSTOMER DETAILS)
========================================================= */
function renderBookingsModule() {
    const thead = document.getElementById("bookingsDynamicThead");
    const tbody = document.getElementById("bookingsDynamicTbody");
    const heading = document.getElementById("bookingSubHeading");
    if (!thead || !tbody) return;

    const statusFilter =
        document.getElementById("bookingStatusFilterSelect")?.value || "All";
    const q = (document.getElementById("bookingTableSearch")?.value || "")
        .trim()
        .toLowerCase();

    const list = getGuests().filter((g) => {
        const stOk = statusFilter === "All" || g.Status === statusFilter;
        const qOk =
            !q ||
            String(g.Fullname || "")
                .toLowerCase()
                .includes(q) ||
            String(g.Email || "")
                .toLowerCase()
                .includes(q) ||
            String(g.Contact_no || "")
                .toLowerCase()
                .includes(q) ||
            String(g.Passport_no || "")
                .toLowerCase()
                .includes(q) ||
            String(g.Flight_no || "")
                .toLowerCase()
                .includes(q) ||
            String(g.tourPackage || "")
                .toLowerCase()
                .includes(q) ||
            String(g.hotelName || "")
                .toLowerCase()
                .includes(q);
        return stOk && qOk;
    });

    if (currentBookingSubTab === "payments") {
        if (heading) heading.textContent = "Guest Payment Collections & Status";
        thead.innerHTML = `
      <tr>
        <th>Id</th>
        <th>Fullname</th>
        <th>Tour Package</th>
        <th>Payment Method</th>
        <th>Earnings</th>
        <th>Status</th>
      </tr>
    `;
        tbody.innerHTML = list
            .map(
                (g) => `
        <tr>
          <td><strong>${g.Id}</strong></td>
          <td>${g.Fullname}</td>
          <td>${g.tourPackage || g.category || "Tour Package"}</td>
          <td>${g.paymentMethod || "GCash"}</td>
          <td><strong>${formatPeso(g.amount)}</strong></td>
          <td><span class="badge-pill ${statusBadgeClass(g.Status)}">${g.Status}</span></td>
        </tr>
      `,
            )
            .join("");
        return;
    }

    if (heading) heading.textContent = "Guest Information Management";
    thead.innerHTML = `
    <tr>
      <th>Id</th>
      <th>Fullname</th>
      <th>Birthdate</th>
      <th>Email &amp; Contact_no</th>
      <th>Passport_no</th>
      <th>Flight_no &amp; Flight_photo</th>
      <th>Valid_id</th>
      <th>Customer Details</th>
      <th>Status</th>
      <th>Actions</th>
    </tr>
  `;

    tbody.innerHTML =
        list.length > 0
            ? list
                  .map((g) => {
                      const isOpen = expandedGuestDetailsIds.has(Number(g.Id));
                      return `
            <tr>
              <td><strong>${g.Id}</strong></td>
              <td><strong>${g.Fullname}</strong></td>
              <td>${g.Birthdate || "N/A"}</td>
              <td>${g.Email}<br><small style="color:#6b7280">${g.Contact_no}</small></td>
              <td>${g.Passport_no || "N/A"}</td>
              <td>${g.Flight_no || "N/A"}<br><small style="color:#6b7280">${g.Flight_photo || "No file"}</small></td>
              <td>${g.Valid_id || "N/A"}</td>
              <td class="cust-details-cell">
                <div class="cust-details-summary">
                  <strong>${g.tourPackage || g.category || "Tour Package"}</strong>
                  <button
                    type="button"
                    class="arrow-expand-btn ${isOpen ? "is-open" : ""}"
                    data-toggle-guest-details="${g.Id}"
                    title="View Tour, Hotel Accommodation, and Booking Info"
                    aria-label="Expand customer details"
                  >&#9662;</button>
                </div>
                ${
                    isOpen
                        ? `
                  <div class="cust-details-drawer">
                    <div class="detail-block-item">
                      <span class="detail-block-title">1. Tour</span>
                      <span class="detail-block-text">${g.tourPackage || "Standard Tour"} (${g.category || "Tour Only"} &mdash; ${g.destination || "Puerto Princesa"})</span>
                    </div>
                    <div class="detail-block-item">
                      <span class="detail-block-title">2. Hotel Accommodation</span>
                      <span class="detail-block-text">${g.hotelName || "Partner Hotel"} &bull; ${g.hotelRoom || "Standard Room"}</span>
                    </div>
                    <div class="detail-block-item">
                      <span class="detail-block-title">3. Booking Info</span>
                      <span class="detail-block-text">Date: ${g.bookingDate || "Nov 2026"} &bull; ${g.guests || 1} pax &bull; ${formatPeso(g.amount)} (${g.paymentMethod || "GCash"})</span>
                    </div>
                  </div>
                `
                        : ""
                }
              </td>
              <td><span class="badge-pill ${statusBadgeClass(g.Status)}">${g.Status}</span></td>
              <td>
                <div class="action-mini-group">
                  ${g.Status !== "Confirmed" ? `<button type="button" class="mini-btn-ok" data-approve-guest="${g.Id}">Confirm</button>` : ""}
                  <button type="button" class="mini-btn-del" data-del-guest="${g.Id}">Delete</button>
                </div>
              </td>
            </tr>
          `;
                  })
                  .join("")
            : `<tr><td colspan="10" style="color:#6b7280">No guest information records found.</td></tr>`;
}

/* =========================================================
   REPORTS MODULE
========================================================= */
function renderReportsModule() {
    const guests = getGuests();
    const totalEarnings = guests.reduce((s, g) => s + Number(g.amount || 0), 0);
    const confirmedEarnings = guests
        .filter((g) => g.Status === "Confirmed")
        .reduce((s, g) => s + Number(g.amount || 0), 0);
    const pendingEarnings = guests
        .filter((g) => g.Status !== "Confirmed")
        .reduce((s, g) => s + Number(g.amount || 0), 0);
    const avgVal = guests.length
        ? Math.round(totalEarnings / guests.length)
        : 0;

    document.getElementById("repConfirmedEarnings").textContent =
        formatPeso(confirmedEarnings);
    document.getElementById("repPendingEarnings").textContent =
        formatPeso(pendingEarnings);
    document.getElementById("repAvgBooking").textContent = formatPeso(avgVal);
    document.getElementById("repTotalPax").textContent = String(guests.length);

    const categories = [
        "Tour Only",
        "Customized Trip",
        "Local Destination",
        "Beyond the Philippines",
    ];
    const catTbody = document.getElementById("reportCategoryTbody");
    if (catTbody) {
        catTbody.innerHTML = categories
            .map((cat) => {
                const rows = guests.filter((g) => g.category === cat);
                const amt = rows.reduce((s, g) => s + Number(g.amount || 0), 0);
                const pct =
                    totalEarnings > 0
                        ? Math.round((amt / totalEarnings) * 100)
                        : 0;
                return `
          <tr>
            <td><strong>${cat}</strong></td>
            <td>${rows.length}</td>
            <td><strong>${formatPeso(amt)}</strong></td>
            <td>${pct}%</td>
          </tr>
        `;
            })
            .join("");
    }

    const methods = ["GCash", "Bank Transfer", "Credit Card", "Others"];
    const payTbody = document.getElementById("reportPaymentTbody");
    if (payTbody) {
        payTbody.innerHTML = methods
            .map((m) => {
                const rows = guests.filter(
                    (g) => (g.paymentMethod || "GCash") === m,
                );
                const amt = rows.reduce((s, g) => s + Number(g.amount || 0), 0);
                return `
          <tr>
            <td><strong>${m}</strong></td>
            <td>${rows.length}</td>
            <td><strong>${formatPeso(amt)}</strong></td>
          </tr>
        `;
            })
            .join("");
    }

    const ledgerTbody = document.getElementById("reportLedgerTbody");
    if (ledgerTbody) {
        ledgerTbody.innerHTML = guests
            .map(
                (g) => `
        <tr>
          <td><strong>${g.Id}</strong></td>
          <td>${g.Bookinginformation_id}</td>
          <td>${g.Fullname}</td>
          <td>${g.category || "Tour Only"}</td>
          <td>${g.destination || "Puerto Princesa"}</td>
          <td>${g.paymentMethod || "GCash"}</td>
          <td><span class="badge-pill ${statusBadgeClass(g.Status)}">${g.Status}</span></td>
          <td><strong>${formatPeso(g.amount)}</strong></td>
        </tr>
      `,
            )
            .join("");
    }
}

function exportReportToCsv() {
    const guests = getGuests();
    const headers = [
        "Id",
        "Fullname",
        "Birthdate",
        "Email",
        "Contact_no",
        "Passport_no",
        "Flight_no",
        "Flight_photo",
        "Valid_id",
        "Tour_Package",
        "Category",
        "Destination",
        "Hotel_Accommodation",
        "Room_Option",
        "Guests_Pax",
        "Payment_Method",
        "Status",
        "Earnings",
    ];
    const lines = [headers.join(",")];

    guests.forEach((g) => {
        const row = [
            g.Id,
            `"${g.Fullname}"`,
            `"${g.Birthdate || ""}"`,
            `"${g.Email || ""}"`,
            `"${g.Contact_no || ""}"`,
            `"${g.Passport_no || ""}"`,
            `"${g.Flight_no || ""}"`,
            `"${g.Flight_photo || ""}"`,
            `"${g.Valid_id || ""}"`,
            `"${g.tourPackage || ""}"`,
            `"${g.category || ""}"`,
            `"${g.destination || ""}"`,
            `"${g.hotelName || ""}"`,
            `"${g.hotelRoom || ""}"`,
            g.guests || 1,
            `"${g.paymentMethod || "GCash"}"`,
            g.Status,
            Number(g.amount || 0),
        ];
        lines.push(row.join(","));
    });

    const blob = new Blob([lines.join("\n")], {
        type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "PPW-GuestInformation-Report.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

/* =========================================================
   DESTINATIONS, HOTEL ACCOMMODATION CRUD & INQUIRIES
========================================================= */
function renderDestinationsGrid() {
    const grid = document.getElementById("destinationsCardsGrid");
    if (!grid) return;
    const items = DESTINATIONS_DATA.filter(
        (d) => currentDestFilter === "All" || d.type === currentDestFilter,
    );
    grid.innerHTML = items
        .map(
            (d) => `
      <article class="dest-card">
        <img src="${d.image}" alt="${d.name}" onerror="this.src='discover.jpg'">
        <div class="dest-card-body">
          <span class="module-eyebrow">${d.type}</span>
          <h3>${d.name}</h3>
          <p>${d.note}</p>
          <strong>${d.bookingsCount} Bookings</strong>
        </div>
      </article>
    `,
        )
        .join("");
}

function renderAccommodations() {
    const tbody = document.getElementById("accommodationsTbody");
    if (!tbody) return;

    const q = (document.getElementById("hotelSearchInput")?.value || "")
        .trim()
        .toLowerCase();
    const list = getHotels().filter(
        (h) =>
            !q ||
            h.hotel.toLowerCase().includes(q) ||
            h.location.toLowerCase().includes(q) ||
            h.room.toLowerCase().includes(q),
    );

    tbody.innerHTML =
        list.length > 0
            ? list
                  .map(
                      (h) => `
          <tr class="${h.enabled ? "" : "row-disabled"}">
            <td><strong>${h.hotel}</strong></td>
            <td>
              <div class="table-thumb-row">
                ${h.companyPic ? `<img src="${h.companyPic}" alt="Company" class="table-thumb-img" title="Attached Picture of Company" onerror="this.src='logo_travel_and_tour.jpg'">` : ""}
                ${h.bedPic ? `<img src="${h.bedPic}" alt="Bed" class="table-thumb-img" title="Attached Picture of Bed" onerror="this.src='customize-pic.jpg'">` : ""}
                ${!h.companyPic && !h.bedPic ? `<span style="color:#9ca3af;font-size:11.5px;">No pics</span>` : ""}
              </div>
            </td>
            <td>${h.location}</td>
            <td>${h.room}</td>
            <td><strong>${formatPeso(h.rate)}</strong></td>
            <td>${renderStatusDot(h.enabled)}</td>
            <td>
              <div class="action-mini-group">
                <button type="button" class="mini-btn-edit" data-edit-hotel="${h.id}">Edit</button>
                <button
                  type="button"
                  class="${h.enabled ? "mini-btn-toggle-disable" : "mini-btn-toggle-enable"}"
                  data-toggle-hotel="${h.id}"
                >
                  ${h.enabled ? "Disable" : "Enable"}
                </button>
                <button type="button" class="mini-btn-del" data-del-hotel="${h.id}">Delete</button>
              </div>
            </td>
          </tr>
        `,
                  )
                  .join("")
            : `<tr><td colspan="7" style="color:#6b7280">No hotel accommodations found.</td></tr>`;
}

function renderAllInquiries() {
    const tbody = document.getElementById("allInquiriesTbody");
    if (!tbody) return;
    tbody.innerHTML = getInquiries()
        .map((q, i) => {
            const isOpen = expandedInquiryIds.has(`full-${q.id}`);
            return `
        <tr>
          <td>${i + 1}.</td>
          <td><strong>${q.name}</strong></td>
          <td>${q.contact || "Customer"}</td>
          <td class="${isOpen ? "msg-cell-expanded" : "msg-cell-clamped"}">${q.message}</td>
          <td>
            <button
              type="button"
              class="arrow-expand-btn ${isOpen ? "is-open" : ""}"
              data-toggle-inq="full-${q.id}"
              title="Expand or collapse message"
              aria-label="Toggle message"
            >&#9662;</button>
          </td>
          <td>${q.date}</td>
          <td><button type="button" class="mini-btn-del" data-del-inq="${q.id}">Remove</button></td>
        </tr>
      `;
        })
        .join("");
}

function renderAllSubViews() {
    renderToursCrud();
    renderBookingsModule();
    renderReportsModule();
    renderDestinationsGrid();
    renderAccommodations();
    renderAllInquiries();
}

/* =========================================================
   EVENT LISTENERS
========================================================= */
document.addEventListener("DOMContentLoaded", () => {
    // Sidebar accordion toggles
    document.querySelectorAll(".nav-group-toggle").forEach((btn) => {
        btn.addEventListener("click", () => {
            btn.closest(".nav-group")?.classList.toggle("open");
        });
    });

    // Main nav items
    document.querySelectorAll(".nav-item[data-view]").forEach((btn) => {
        btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    // Sub-nav items
    document.querySelectorAll(".nav-subitem").forEach((sub) => {
        sub.addEventListener("click", () => {
            const targetView = sub.dataset.view;
            if (sub.dataset.category) {
                syncTourCategorySelection(sub.dataset.category);
            }
            if (sub.dataset.bookingTab) {
                currentBookingSubTab = sub.dataset.bookingTab;
                document
                    .querySelectorAll("#bookingSubTabs .pill-tab")
                    .forEach((p) => {
                        p.classList.toggle(
                            "active",
                            p.dataset.bsub === currentBookingSubTab,
                        );
                    });
            }
            if (sub.dataset.destTab) {
                currentDestFilter = sub.dataset.destTab;
                document
                    .querySelectorAll("#destFilterTabs .pill-tab")
                    .forEach((p) => {
                        p.classList.toggle(
                            "active",
                            p.dataset.destFilter === currentDestFilter,
                        );
                    });
            }
            switchView(targetView);
        });
    });

    // Card jump shortcuts
    document.querySelectorAll("[data-jump-view]").forEach((el) => {
        el.addEventListener("click", () => switchView(el.dataset.jumpView));
    });
    document.querySelectorAll("[data-jump-tourcat]").forEach((el) => {
        el.addEventListener("click", () => {
            syncTourCategorySelection(el.dataset.jumpTourcat);
            switchView("tours");
        });
    });

    // Mobile sidebar
    document
        .getElementById("mobileSidebarOpen")
        ?.addEventListener("click", () => {
            document
                .getElementById("adminSidebar")
                ?.classList.add("mobile-open");
        });
    document
        .getElementById("mobileSidebarClose")
        ?.addEventListener("click", () => {
            document
                .getElementById("adminSidebar")
                ?.classList.remove("mobile-open");
        });

    // Notifications
    document.getElementById("notifToggleBtn")?.addEventListener("click", () => {
        const pop = document.getElementById("notifPopover");
        if (pop) pop.hidden = !pop.hidden;
    });
    document
        .getElementById("clearNotifViewBtn")
        ?.addEventListener("click", () => {
            const pop = document.getElementById("notifPopover");
            if (pop) pop.hidden = true;
            document.getElementById("bookingStatusFilterSelect").value =
                "Pending";
            switchView("bookings");
        });

    // Chart selects
    document
        .getElementById("overviewRangeSelect")
        ?.addEventListener("change", (e) => {
            renderBookingLineChart(e.target.value);
        });
    document
        .getElementById("paymentPeriodSelect")
        ?.addEventListener("change", (e) => {
            renderPaymentDonut(e.target.value);
        });

    // Quick actions
    const dlg = document.getElementById("quickActionDialog");
    document
        .getElementById("qaCreateBookingBtn")
        ?.addEventListener("click", () => dlg?.showModal());
    document
        .getElementById("openNewBookingModalBtn")
        ?.addEventListener("click", () => dlg?.showModal());
    document
        .getElementById("closeDialogBtn")
        ?.addEventListener("click", () => dlg?.close());
    document
        .getElementById("cancelDialogBtn")
        ?.addEventListener("click", () => dlg?.close());

    document.getElementById("qaAddTourBtn")?.addEventListener("click", () => {
        switchView("tours");
        document.getElementById("tourDestInput")?.focus();
    });
    document
        .getElementById("qaOpenReportsBtn")
        ?.addEventListener("click", () => switchView("reports"));

    // Save Guest Information Modal
    document
        .getElementById("quickActionForm")
        ?.addEventListener("submit", (e) => {
            e.preventDefault();
            const Fullname = document.getElementById("gFullname")?.value.trim();
            const Birthdate =
                document.getElementById("gBirthdate")?.value || "";
            const Email = document.getElementById("gEmail")?.value.trim();
            const Contact_no = document
                .getElementById("gContactNo")
                ?.value.trim();
            const Passport_no =
                document.getElementById("gPassportNo")?.value.trim() || null;
            const Flight_no =
                document.getElementById("gFlightNo")?.value.trim() || null;
            const Flight_photo =
                document.getElementById("gFlightPhoto")?.value.trim() || null;
            const Valid_id =
                document.getElementById("gValidId")?.value.trim() || "";

            const tourPackage =
                document.getElementById("gTourPackage")?.value.trim() ||
                "Underground River Tour";
            const category =
                document.getElementById("gTourCategory")?.value || "Tour Only";
            const destination =
                document.getElementById("gDestLabel")?.value.trim() ||
                "Puerto Princesa";

            const hotelName =
                document.getElementById("gHotelName")?.value.trim() ||
                "Puerto Princesa Bayfront Hotel";
            const hotelRoom =
                document.getElementById("gHotelRoom")?.value.trim() ||
                "Deluxe Twin Room";

            const guests = Number(document.getElementById("gPax")?.value || 2);
            const amount = Number(
                document.getElementById("gAmount")?.value || 2800,
            );
            const paymentMethod =
                document.getElementById("gPaymentMethod")?.value || "GCash";
            const Status =
                document.getElementById("gStatus")?.value || "Pending";

            if (Fullname) {
                const list = getGuests();
                const nextId =
                    list.reduce(
                        (max, item) => Math.max(max, Number(item.Id || 0)),
                        0,
                    ) + 1;
                const today = new Date().toLocaleDateString("en-US", {
                    month: "short",
                    day: "2-digit",
                    year: "numeric",
                });
                list.unshift({
                    Id: nextId,
                    Fullname,
                    Birthdate,
                    Email,
                    Contact_no,
                    Passport_no,
                    Flight_no,
                    Flight_photo,
                    Valid_id,
                    Status,
                    Bookinginformation_id: 100 + nextId,
                    category,
                    tourPackage,
                    destination,
                    hotelName,
                    hotelRoom,
                    guests,
                    bookingDate: today,
                    amount,
                    paymentMethod,
                });
                writeLS(STORAGE_KEYS.guests, list);
            }

            e.target.reset();
            dlg?.close();
            renderDashboard();
            renderAllSubViews();
        });

    // Tours category tabs
    document.querySelectorAll("#tourCategoryTabs .pill-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
            syncTourCategorySelection(tab.dataset.tourCat);
            renderToursCrud();
        });
    });

    document
        .getElementById("tourSearchInput")
        ?.addEventListener("input", renderToursCrud);

    // Pictures: up to 10 per package (kept old ones + new uploads)
    document
        .getElementById("tourFivePicsInput")
        ?.addEventListener("change", (e) => {
            const files = Array.from(e.target.files || []);
            const room = Math.max(MAX_PACKAGE_PICS - stagedPics.length, 0);
            if (files.length > room) {
                alert(
                    `You can attach up to ${MAX_PACKAGE_PICS} pictures only. ${room} more allowed.`,
                );
            }
            files.slice(0, room).forEach((file) => {
                stagedPics.push({
                    kind: "new",
                    file,
                    preview: URL.createObjectURL(file),
                });
            });
            e.target.value = "";
            renderTourFivePicsPreview();
        });

    document
        .getElementById("tourFivePicsPreview")
        ?.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-remove-pic]");
            if (!btn) return;
            stagedPics.splice(Number(btn.dataset.removePic), 1);
            renderTourFivePicsPreview();
        });

    const tourForm = document.getElementById("tourCrudForm");

    // Inclusions / exclusions / itinerary: typing updates the draft
    tourForm?.addEventListener("input", (e) => {
        const t = e.target;
        const idx = Number(t.dataset.idx);
        if (t.dataset.list === "itt" && draftItinerary[idx])
            draftItinerary[idx].title = t.value;
        else if (t.dataset.list === "itd" && draftItinerary[idx])
            draftItinerary[idx].description = t.value;
    });

    document
        .getElementById("itineraryDaysSelect")
        ?.addEventListener("change", (e) => {
            const n = Number(e.target.value);
            if (n < draftItinerary.length) {
                const hasText = draftItinerary
                    .slice(n)
                    .some((d) => d.title.trim() || d.description.trim());
                if (
                    hasText &&
                    !confirm(
                        "Some days with details will be removed. Continue?",
                    )
                ) {
                    syncItineraryDaysSelect();
                    return;
                }
            }
            while (draftItinerary.length < n) {
                draftItinerary.push({ title: "", description: "" });
            }
            draftItinerary.length = n;
            renderDraftLists();
        });

    tourForm?.addEventListener("submit", async (e) => {
        e.preventDefault();
        const saveBtn = document.getElementById("saveTourBtn");
        const category = currentTourCategoryFilter;
        const isBtP = category === "Beyond the Philippines";
        const name = document.getElementById("tourNameInput").value.trim();
        const priceRaw = document.getElementById("tourPriceInput").value;
        const price = Number(priceRaw);
        const description = document
            .getElementById("tourDescInput")
            .value.trim();
        const location = document.getElementById("tourDestInput").value.trim();
        const countryId = document.getElementById("tourCountrySelect").value;

        if (name.length < 2) return alert("Please enter the package name.");
        if (priceRaw === "" || price < 0)
            return alert("Please enter a valid price.");
        if (!description) return alert("Please enter the description.");
        if (isBtP && !countryId) return alert("Please choose a country.");
        if (!isBtP && !location) return alert("Please enter the destination.");
        if (stagedPics.length === 0)
            return alert("Please attach at least one picture.");

        const fd = new FormData();
        fd.append("id", document.getElementById("editingTourId").value || "0");
        fd.append("category", category);
        fd.append("name", name);
        fd.append("price", priceRaw);
        fd.append("description", description);
        if (isBtP) fd.append("country_id", countryId);
        else fd.append("location", location);

        splitLines(
            document.getElementById("tourInclusionsInput").value,
        ).forEach((s) => fd.append("inclusions[]", s));
        splitLines(
            document.getElementById("tourExclusionsInput").value,
        ).forEach((s) => fd.append("exclusions[]", s));
        for (let i = 0; i < draftItinerary.length; i++) {
            if (!draftItinerary[i].title.trim()) {
                return alert(`Please enter the title for Day ${i + 1}.`);
            }
        }
        draftItinerary.forEach((d) => {
            fd.append("itinerary_title[]", d.title.trim());
            fd.append("itinerary_desc[]", d.description.trim());
        });

        stagedPics.forEach((pic) => {
            if (pic.kind === "existing") fd.append("keep_image_ids[]", pic.id);
        });
        stagedPics.forEach((pic) => {
            if (pic.kind === "new") fd.append("pics[]", pic.file);
        });

        saveBtn.disabled = true;
        const res = await apiPostForm(
            "/laravel-e-commerce/public/api/packages/save",
            fd,
        );
        saveBtn.disabled = false;
        if (!res.success)
            return alert(res.message || "Could not save the package.");

        resetTourForm();
        await loadPackages();
        renderDashboard();
        renderToursCrud();
    });

    document
        .getElementById("cancelTourEditBtn")
        ?.addEventListener("click", resetTourForm);

    document
        .getElementById("toursCrudTbody")
        ?.addEventListener("click", async (e) => {
            const editBtn = e.target.closest("[data-edit-tour]");
            const toggleBtn = e.target.closest("[data-toggle-tour]");
            const deleteBtn = e.target.closest("[data-delete-tour]");

            if (editBtn) {
                const pkg = getTours().find(
                    (x) => x.id === editBtn.dataset.editTour,
                );
                if (!pkg) return;
                document.getElementById("editingTourId").value = pkg.id;
                document.getElementById("tourDestInput").value = pkg.location;
                document.getElementById("tourNameInput").value = pkg.name;
                document.getElementById("tourPriceInput").value = pkg.price;
                document.getElementById("tourDescInput").value =
                    pkg.description;
                document.getElementById("tourCountrySelect").value =
                    pkg.country_id;
                stagedPics = pkg.images.map((img) => ({
                    kind: "existing",
                    id: img.id,
                    url: img.url,
                }));
                document.getElementById("tourInclusionsInput").value =
                    pkg.inclusions.join("\n");
                document.getElementById("tourExclusionsInput").value =
                    pkg.exclusions.join("\n");
                draftItinerary = pkg.itinerary.map((d) => ({
                    title: d.title,
                    description: d.description,
                }));
                renderDraftLists();
                renderTourFivePicsPreview();
                document.getElementById("tourFormHeading").textContent =
                    "Edit Tour Package";
                document.getElementById("cancelTourEditBtn").hidden = false;
                tourForm?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
            } else if (deleteBtn) {
                const pkg = getTours().find(
                    (x) => x.id === deleteBtn.dataset.deleteTour,
                );
                if (!pkg) return;
                if (
                    !confirm(
                        `Delete "${pkg.name}"? This also removes its pictures.`,
                    )
                )
                    return;
                const res = await apiPost(
                    "/laravel-e-commerce/public/api/packages/delete",
                    { id: Number(pkg.id) },
                );
                if (!res.success) return alert(res.message);
                if (document.getElementById("editingTourId").value === pkg.id)
                    resetTourForm();
                await loadPackages();
                renderDashboard();
                renderToursCrud();
            } else if (toggleBtn) {
                const res = await apiPost(
                    "/laravel-e-commerce/public/api/packages/toggle",
                    {
                        id: Number(toggleBtn.dataset.toggleTour),
                    },
                );
                if (!res.success) return alert(res.message);
                await loadPackages();
                renderDashboard();
                renderToursCrud();
            }
        });

    // Hotel Accommodation CRUD + Company & Bed Picture Uploads
    document
        .getElementById("hotelCompanyPicInput")
        ?.addEventListener("change", async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            stagedHotelCompanyPic = await fileToDataUrl(file);
            renderHotelPicPreviews();
        });

    document
        .getElementById("hotelBedPicInput")
        ?.addEventListener("change", async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            stagedHotelBedPic = await fileToDataUrl(file);
            renderHotelPicPreviews();
        });

    document
        .getElementById("hotelSearchInput")
        ?.addEventListener("input", renderAccommodations);

    document
        .getElementById("hotelCrudForm")
        ?.addEventListener("submit", (e) => {
            e.preventDefault();
            const editId = document.getElementById("editingHotelId").value;
            const hotel = document
                .getElementById("hotelNameInput")
                .value.trim();
            const location = document
                .getElementById("hotelLocInput")
                .value.trim();
            const room = document.getElementById("hotelRoomInput").value.trim();
            const rate = Number(
                document.getElementById("hotelRateInput").value,
            );
            if (!hotel || !location || !room) return;

            const list = getHotels();
            if (editId) {
                const idx = list.findIndex((x) => x.id === editId);
                if (idx !== -1) {
                    list[idx] = {
                        ...list[idx],
                        hotel,
                        location,
                        room,
                        rate,
                        companyPic:
                            stagedHotelCompanyPic || list[idx].companyPic || "",
                        bedPic: stagedHotelBedPic || list[idx].bedPic || "",
                    };
                }
            } else {
                list.unshift({
                    id: "h-" + Date.now(),
                    hotel,
                    location,
                    room,
                    rate,
                    enabled: true,
                    companyPic: stagedHotelCompanyPic || "",
                    bedPic: stagedHotelBedPic || "",
                });
            }

            writeLS(STORAGE_KEYS.hotels, list);
            document.getElementById("editingHotelId").value = "";
            document.getElementById("hotelFormHeading").textContent =
                "Add / Edit Hotel Accommodation";
            document.getElementById("cancelHotelEditBtn").hidden = true;
            stagedHotelCompanyPic = "";
            stagedHotelBedPic = "";
            renderHotelPicPreviews();
            e.target.reset();
            renderAccommodations();
        });

    document
        .getElementById("cancelHotelEditBtn")
        ?.addEventListener("click", () => {
            document.getElementById("editingHotelId").value = "";
            document.getElementById("hotelFormHeading").textContent =
                "Add / Edit Hotel Accommodation";
            document.getElementById("cancelHotelEditBtn").hidden = true;
            stagedHotelCompanyPic = "";
            stagedHotelBedPic = "";
            renderHotelPicPreviews();
            document.getElementById("hotelCrudForm")?.reset();
        });

    document
        .getElementById("accommodationsTbody")
        ?.addEventListener("click", (e) => {
            const editBtn = e.target.closest("[data-edit-hotel]");
            const toggleBtn = e.target.closest("[data-toggle-hotel]");
            const delBtn = e.target.closest("[data-del-hotel]");

            if (editBtn) {
                const item = getHotels().find(
                    (x) => x.id === editBtn.dataset.editHotel,
                );
                if (!item) return;
                document.getElementById("editingHotelId").value = item.id;
                document.getElementById("hotelNameInput").value = item.hotel;
                document.getElementById("hotelLocInput").value = item.location;
                document.getElementById("hotelRoomInput").value = item.room;
                document.getElementById("hotelRateInput").value = item.rate;
                stagedHotelCompanyPic = item.companyPic || "";
                stagedHotelBedPic = item.bedPic || "";
                renderHotelPicPreviews();
                document.getElementById("hotelFormHeading").textContent =
                    "Edit Hotel Accommodation";
                document.getElementById("cancelHotelEditBtn").hidden = false;
            } else if (toggleBtn) {
                const updated = getHotels().map((item) =>
                    item.id === toggleBtn.dataset.toggleHotel
                        ? { ...item, enabled: !item.enabled }
                        : item,
                );
                writeLS(STORAGE_KEYS.hotels, updated);
                renderAccommodations();
            } else if (delBtn) {
                const updated = getHotels().filter(
                    (item) => item.id !== delBtn.dataset.delHotel,
                );
                writeLS(STORAGE_KEYS.hotels, updated);
                renderAccommodations();
            }
        });

    // Guest Information sub-tabs, Customer Details drawer toggle, & status actions
    document.querySelectorAll("#bookingSubTabs .pill-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
            currentBookingSubTab = tab.dataset.bsub;
            document
                .querySelectorAll("#bookingSubTabs .pill-tab")
                .forEach((t) => t.classList.remove("active"));
            tab.classList.add("active");
            renderBookingsModule();
        });
    });

    document
        .getElementById("bookingStatusFilterSelect")
        ?.addEventListener("change", renderBookingsModule);
    document
        .getElementById("bookingTableSearch")
        ?.addEventListener("input", renderBookingsModule);

    document
        .getElementById("bookingsDynamicTbody")
        ?.addEventListener("click", (e) => {
            const expandBtn = e.target.closest("[data-toggle-guest-details]");
            const appBtn = e.target.closest("[data-approve-guest]");
            const delBtn = e.target.closest("[data-del-guest]");

            if (expandBtn) {
                const targetId = Number(expandBtn.dataset.toggleGuestDetails);
                if (expandedGuestDetailsIds.has(targetId)) {
                    expandedGuestDetailsIds.delete(targetId);
                } else {
                    expandedGuestDetailsIds.add(targetId);
                }
                renderBookingsModule();
            } else if (appBtn) {
                const targetId = Number(appBtn.dataset.approveGuest);
                const updated = getGuests().map((g) =>
                    Number(g.Id) === targetId
                        ? { ...g, Status: "Confirmed" }
                        : g,
                );
                writeLS(STORAGE_KEYS.guests, updated);
                renderDashboard();
                renderAllSubViews();
            } else if (delBtn) {
                const targetId = Number(delBtn.dataset.delGuest);
                const updated = getGuests().filter(
                    (g) => Number(g.Id) !== targetId,
                );
                writeLS(STORAGE_KEYS.guests, updated);
                renderDashboard();
                renderAllSubViews();
            }
        });

    // Arrow Down Expand/Collapse for Inquiries
    document.body.addEventListener("click", (e) => {
        const arrowBtn = e.target.closest("[data-toggle-inq]");
        if (!arrowBtn) return;
        const key = arrowBtn.dataset.toggleInq;
        if (expandedInquiryIds.has(key)) {
            expandedInquiryIds.delete(key);
        } else {
            expandedInquiryIds.add(key);
        }
        renderDashboard();
        renderAllInquiries();
    });

    // Reports export & print
    document
        .getElementById("exportReportCsvBtn")
        ?.addEventListener("click", exportReportToCsv);
    document
        .getElementById("printReportBtn")
        ?.addEventListener("click", () => window.print());

    // Destinations filter
    document.querySelectorAll("#destFilterTabs .pill-tab").forEach((tab) => {
        tab.addEventListener("click", () => {
            currentDestFilter = tab.dataset.destFilter;
            document
                .querySelectorAll("#destFilterTabs .pill-tab")
                .forEach((t) => t.classList.remove("active"));
            tab.classList.add("active");
            renderDestinationsGrid();
        });
    });

    // Inquiries delete
    document
        .getElementById("allInquiriesTbody")
        ?.addEventListener("click", (e) => {
            const delBtn = e.target.closest("[data-del-inq]");
            if (!delBtn) return;
            const updated = getInquiries().filter(
                (q) => q.id !== delBtn.dataset.delInq,
            );
            writeLS(STORAGE_KEYS.inquiries, updated);
            renderDashboard();
            renderAllInquiries();
        });

    // Auth gate & Logout / Reset
    // Login is handled by login.html (checked on the server).
    document
        .getElementById("adminGateForm")
        ?.addEventListener("submit", (e) => {
            e.preventDefault();
            window.location.replace("login.html");
        });

    document
        .getElementById("gateQuickBtn")
        ?.addEventListener("click", () =>
            window.location.replace("login.html"),
        );

    // Logout ends the server session, then goes back to login.html
    const logoutAdmin = async () => {
        try {
            await fetch("/laravel-e-commerce/public/api/logout", {
                method: "POST",
            });
        } catch (err) {
            console.error("Logout error:", err);
        }
        writeLS(STORAGE_KEYS.session, false);
        window.location.replace("login.html");
    };

    document
        .getElementById("sidebarLogoutBtn")
        ?.addEventListener("click", logoutAdmin);
    document
        .getElementById("settingsSignOutBtn")
        ?.addEventListener("click", logoutAdmin);

    document
        .getElementById("restoreAllDemoDataBtn")
        ?.addEventListener("click", () => {
            writeLS(STORAGE_KEYS.tours, DEFAULT_TOURS);
            writeLS(STORAGE_KEYS.guests, DEFAULT_GUESTS);
            writeLS(STORAGE_KEYS.hotels, DEFAULT_HOTELS);
            writeLS(STORAGE_KEYS.inquiries, DEFAULT_INQUIRIES);
            renderDashboard();
            renderAllSubViews();
        });

    syncTourCategorySelection("Tour Only");
    renderTourFivePicsPreview();
    populateItineraryDaysSelect();
    renderDraftLists();
    renderHotelPicPreviews();
    checkServerSession();
});

/* Ask the PHP server if an ADMIN is logged in. If not, go to login.html. */
async function checkServerSession() {
    try {
        const res = await fetch("/laravel-e-commerce/public/api/session", {
            cache: "no-store",
        });
        const data = await res.json();

        if (data.logged_in && data.role === "admin") {
            setAuthUnlocked(true);
            loadCountries();
            loadPackages().then(() => {
                renderDashboard();
                renderToursCrud();
            });
        } else {
            window.location.replace("login.html");
        }
    } catch (err) {
        console.error("Session check error:", err);
        window.location.replace("login.html");
    }
}
