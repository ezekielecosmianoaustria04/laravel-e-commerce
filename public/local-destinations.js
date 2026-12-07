
/* ==========================================
   LOCAL DESTINATIONS
   FULL REVISED JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const $ = id => document.getElementById(id);

    /* ==========================================
       PHILIPPINES MAP BOUNDS
    ========================================== */

    const bounds = {

        Luzon: [
            [8, 116.8],
            [21.5, 123.5]
        ],

        Visayas: [
            [9, 121],
            [12.8, 126]
        ],

        Mindanao: [
            [4.8, 122],
            [9.6, 127]
        ]

    };


    /* ==========================================
       HTML ELEMENTS
    ========================================== */

    const choices = [
        ...document.querySelectorAll(".island-choice")
    ];

    const groups = [
        ...document.querySelectorAll(".region-group")
    ];

    const places = [
        ...document.querySelectorAll(".place-card")
    ];

    const title = $("selectedIslandTitle");

    const hint = $("selectionHint");

    const mapLabel = $("mapSelection");

    const palawanPackages = $("palawan-packages");

    let map = null;

    let marker = null;


    /* ==========================================
       PALAWAN PRE-PACKAGED TOURS
    ========================================== */

    function showPalawanPackages(show = false) {

        if (palawanPackages) {

            palawanPackages.hidden = !show;

        }

    }

    showPalawanPackages(false);


    /* ==========================================
       INITIALIZE SATELLITE MAP
    ========================================== */

    if (typeof L !== "undefined" && $("philippinesMap")) {

        map = L.map("philippinesMap", {

            scrollWheelZoom: false

        }).setView([12.5, 122.3], 6);


        L.tileLayer(

            "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",

            {
                maxZoom: 18,

                attribution:
                    "Imagery © Esri and its data providers"
            }

        ).addTo(map).on("tileerror", () => {

            if (mapLabel) {

                mapLabel.textContent =
                    "Map imagery could not load. Destination selection still works.";

            }

        });

    } else if ($("philippinesMap")) {

        $("philippinesMap").textContent =
            "Map unavailable. Check your internet connection.";

    }


    /* ==========================================
       SELECT ISLAND GROUP
    ========================================== */

    function selectIsland(island) {

        if (!bounds[island]) return;

        showPalawanPackages(false);


        /* UPDATE ISLAND BUTTONS */

        choices.forEach(button => {

            const active =
                button.dataset.island === island;

            button.classList.toggle("active", active);

            button.setAttribute(
                "aria-pressed",
                String(active)
            );

        });


        /* SHOW SELECTED REGIONS */

        groups.forEach(group => {

            group.hidden =
                group.dataset.island !== island;

            const grid =
                group.querySelector(".place-grid");

            const toggle =
                group.querySelector(".region-toggle");

            if (grid) {

                grid.hidden = true;

            }

            if (toggle) {

                toggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        });


        /* REMOVE PREVIOUS SELECTED PLACE */

        places.forEach(place => {

            place.classList.remove("active");

        });


        /* UPDATE TEXT */

        if (title) {

            title.textContent = island + " Regions";

        }

        if (hint) {

            hint.textContent =
                "Choose a region below to view provinces and cities.";

        }

        if (mapLabel) {

            mapLabel.textContent =
                "Showing " + island +
                ". Select a province or city to zoom in.";

        }


        /* ZOOM MAP */

        if (map) {

            if (marker) {

                map.removeLayer(marker);

                marker = null;

            }

            map.fitBounds(bounds[island], {

                padding: [20, 20]

            });

            setTimeout(() => {

                map.invalidateSize();

            }, 100);

        }

    }


    /* ==========================================
       ISLAND BUTTON CLICK EVENTS
    ========================================== */

    choices.forEach(button => {

        button.addEventListener("click", () => {

            selectIsland(button.dataset.island);

        });

    });


    /* ==========================================
       REGION DROPDOWN
    ========================================== */

    groups.forEach(group => {

        const toggle =
            group.querySelector(".region-toggle");

        const grid =
            group.querySelector(".place-grid");

        if (!toggle || !grid) return;


        toggle.addEventListener("click", () => {

            showPalawanPackages(false);


            places.forEach(place => {

                place.classList.remove("active");

            });


            const opening = grid.hidden;


            /* CLOSE OTHER REGIONS */

            groups
                .filter(item => !item.hidden)
                .forEach(item => {

                    const itemGrid =
                        item.querySelector(".place-grid");

                    const itemToggle =
                        item.querySelector(".region-toggle");

                    if (itemGrid) {

                        itemGrid.hidden = true;

                    }

                    if (itemToggle) {

                        itemToggle.setAttribute(
                            "aria-expanded",
                            "false"
                        );

                    }

                });


            /* OPEN SELECTED REGION */

            grid.hidden = !opening;

            toggle.setAttribute(
                "aria-expanded",
                String(opening)
            );


            if (opening) {

                if (hint) {

                    hint.textContent =
                        "Select a province or city in " +
                        group.dataset.region + ".";

                }

                if (mapLabel) {

                    mapLabel.textContent =
                        group.dataset.region;

                }

            }

        });

    });


    /* ==========================================
       SELECT PROVINCE OR CITY
    ========================================== */

    places.forEach(button => {

        button.addEventListener("click", () => {


            /* REMOVE PREVIOUS ACTIVE PLACE */

            places.forEach(place => {

                place.classList.remove("active");

            });

            button.classList.add("active");


            /* GET LOCATION DATA */

            const name = button.dataset.place;

            const lat = Number(button.dataset.lat);

            const lng = Number(button.dataset.lng);


            /* SHOW PALAWAN PACKAGES */

            const selectedRegion =
                button.closest(".region-group");

            const isPalawan =

                name === "Palawan" &&

                selectedRegion?.dataset.island === "Luzon" &&

                selectedRegion?.dataset.region?.includes("MIMAROPA") &&

                !selectedRegion.hidden &&

                selectedRegion.querySelector(".place-grid")?.hidden === false;


            showPalawanPackages(isPalawan);


            /* UPDATE SELECTED LOCATION */

            if (mapLabel) {

                mapLabel.textContent =
                    "Selected: " + name +
                    " (approximate location)";

            }


            /* UPDATE MAP MARKER */

            if (

                map &&

                Number.isFinite(lat) &&

                Number.isFinite(lng)

            ) {

                if (marker) {

                    map.removeLayer(marker);

                }

                const popup =
                    document.createElement("strong");

                popup.textContent = name;


                marker = L.marker([lat, lng])

                    .addTo(map)

                    .bindPopup(popup);


                map.flyTo(

                    [lat, lng],

                    9,

                    {
                        duration: 1.1
                    }

                );

                marker.openPopup();

            }


            /* SCROLL TO MAP */

            document.querySelector(".map-panel")

                ?.scrollIntoView({

                    behavior: "smooth",

                    block: "nearest"

                });

        });

    });


    /* ==========================================
       OPEN SELECTED DESTINATION
    ========================================== */

    function openDestination(name) {

        const place = places.find(place =>

            place.dataset.place === name

        );

        const region = groups.find(group =>

            group.dataset.region === name

        );


        if (place || region) {

            const group =

                region || place.closest(".region-group");

            if (!group) return;

            selectIsland(group.dataset.island);


            group.querySelector(".region-toggle")
                ?.click();


            if (place) {

                place.click();

            } else {

                group.scrollIntoView({

                    behavior: "smooth",

                    block: "center"

                });

            }


            /* CLOSE HEADER SEARCH */

            if ($("headerSearchForm")) {

                $("headerSearchForm").hidden = true;

            }

            if ($("headerSearchToggle")) {

                $("headerSearchToggle").setAttribute(
                    "aria-expanded",
                    "false"
                );

                $("headerSearchToggle").setAttribute(
                    "aria-label",
                    "Open search"
                );

                const icon =
                    $("headerSearchToggle").querySelector("i");

                if (icon) {

                    icon.className = "bi bi-search";

                }

            }

            return;

        }


        /* PALAWAN DESTINATIONS */

        if ([

            "Puerto Princesa",
            "El Nido",
            "Coron",
            "Port Barton"

        ].includes(name)) {

            window.location.href =

                "tripplanner.html?view=tour-only&destination=" +

                encodeURIComponent(name);

            return;

        }


        /* INTERNATIONAL DESTINATIONS */

        if (["Japan", "Vietnam"].includes(name)) {

            window.location.href =
                "beyond-philippines.html";

            return;

        }


        if (mapLabel) {

            mapLabel.textContent =

                "No map entry for " + name +

                " in the current directory.";

        }

    }


    /* ==========================================
       HEADER SEARCH DESTINATIONS
    ========================================== */

    const destinations = [

        /* PALAWAN */

        "Puerto Princesa",
        "El Nido",
        "Coron",
        "Port Barton",

        /* LUZON */

        "Baguio",
        "Benguet",
        "Ilocos",
        "Pangasinan",
        "Pampanga",
        "Zambales",
        "Olongapo",

        /* VISAYAS */

        "Cebu",
        "Bohol",
        "Boracay",
        "Iloilo",
        "Bacolod",
        "Siquijor",
        "Dumaguete",
        "Samar",
        "Leyte",

        /* MINDANAO */

        "Davao",
        "Cagayan de Oro",
        "Camiguin",
        "Siargao",
        "Bukidnon",
        "General Santos",

        /* INTERNATIONAL */

        "Japan",
        "Vietnam"

    ];


    /* ==========================================
       DESTINATION PAGE URL
    ========================================== */

    function destinationURL(destination) {

        if (["Japan", "Vietnam"].includes(destination)) {

            return "beyond-philippines.html";

        }

        return "local-destinations.html";

    }


    /* ==========================================
       NORMALIZE SEARCH
    ========================================== */

    function normalizeSearch(value) {

        return String(value || "")

            .toLowerCase()

            .trim()

            .replace(/[\s-]+/g, "");

    }


    /* ==========================================
       LIVE DESTINATION SEARCH
    ========================================== */

    function searchDestinations(openFirst = false) {

        const input = $("home-location-search");

        const results = $("home-search-results");

        if (!input || !results) return;


        const query = normalizeSearch(input.value);

        results.replaceChildren();

        results.style.display =
            query ? "flex" : "none";

        if (!query) return;


        /* COMBINE ALL DESTINATIONS */

        const allDestinations = [

            ...new Set([

                ...places.map(
                    place => place.dataset.place
                ),

                ...groups.map(
                    group => group.dataset.region
                ),

                ...destinations

            ])

        ].filter(Boolean);


        /* FILTER RESULTS */

        const matches = allDestinations.filter(

            destination =>

                normalizeSearch(destination)
                    .includes(query)

        );


        /* OPEN FIRST MATCH */

        if (openFirst && matches.length) {

            openDestination(matches[0]);

            return;

        }


        /* NO MATCH */

        if (!matches.length) {

            const message =
                document.createElement("p");

            message.textContent =
                "No matching destinations.";

            message.style.padding = "14px";

            results.append(message);

            return;

        }


        /* DISPLAY RESULTS */

        matches.forEach(destination => {

            const link =
                document.createElement("a");

            link.href =
                destinationURL(destination);

            link.textContent = destination;


            link.addEventListener("click", event => {

                event.preventDefault();

                openDestination(destination);

            });

            results.append(link);

        });

    }


    /* ==========================================
       HEADER INITIALIZATION
    ========================================== */

    function initializeHeader() {

        const header =
            document.querySelector(".ppow-header");

        const searchForm =
            $("headerSearchForm");

        const searchToggle =
            $("headerSearchToggle");

        const searchInput =
            $("home-location-search");

        const searchResults =
            $("home-search-results");

        const mobileMenu =
            $("mobileMenuToggle");

        const navigation =
            $("mainNavigation");

        if (!header) return;


        /* ======================================
           OPEN OR CLOSE HEADER SEARCH
        ====================================== */

        function setSearch(open) {

            if (!searchForm || !searchToggle) return;

            searchForm.hidden = !open;


            searchToggle.setAttribute(

                "aria-expanded",

                String(open)

            );


            searchToggle.setAttribute(

                "aria-label",

                open ? "Close search" : "Open search"

            );


            const icon =
                searchToggle.querySelector("i");


            if (icon) {

                icon.className = open

                    ? "bi bi-x-lg"

                    : "bi bi-search";

            }


            if (open) {

                setMenu(false);

                if (searchInput) {

                    searchInput.focus();

                    searchDestinations();

                }

            } else {

                if (searchResults) {

                    searchResults.style.display = "none";

                }

            }

        }


        /* ======================================
           MOBILE NAVIGATION
        ====================================== */

        function setMenu(open) {

            if (!navigation || !mobileMenu) return;


            navigation.classList.toggle(
                "open",
                open
            );


            mobileMenu.setAttribute(

                "aria-expanded",

                String(open)

            );


            const icon =
                mobileMenu.querySelector("i");


            if (icon) {

                icon.className = open

                    ? "bi bi-x-lg"

                    : "bi bi-list";

            }


            if (open) {

                setSearch(false);

            }

        }


        /* SEARCH BUTTON */

        if (searchToggle && searchForm) {

            searchToggle.addEventListener(

                "click",

                () => {

                    setSearch(searchForm.hidden);

                }

            );

        }


        /* LIVE SEARCH */

        if (searchInput) {

            searchInput.addEventListener(

                "input",

                () => {

                    searchDestinations();

                }

            );

        }


        /* SEARCH FORM */

        if (searchForm) {

            searchForm.addEventListener(

                "submit",

                event => {

                    event.preventDefault();

                    searchDestinations(true);

                }

            );

        }


        /* MOBILE MENU BUTTON */

        if (mobileMenu && navigation) {

            mobileMenu.addEventListener(

                "click",

                () => {

                    setMenu(

                        !navigation.classList.contains("open")

                    );

                }

            );


            navigation.querySelectorAll("a")

                .forEach(link => {

                    link.addEventListener("click", () => {

                        setMenu(false);

                    });

                });

        }


        /* CLOSE SEARCH WHEN CLICKING OUTSIDE */

        document.addEventListener("click", event => {

            if (

                !event.target.closest(
                    ".header-search-wrapper"
                )

            ) {

                setSearch(false);

            }


            if (!header.contains(event.target)) {

                setMenu(false);

            }

        });


        /* ESCAPE KEY */

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {

                setSearch(false);

                setMenu(false);

            }

        });


        /* ACTIVE NAVIGATION LINK */

        const currentPage =

            window.location.pathname.split("/").pop()

            || "index.html";


        if (navigation) {

            navigation.querySelectorAll("a")

                .forEach(link => {

                    const linkPage = new URL(

                        link.href,

                        window.location.href

                    ).pathname.split("/").pop();


                    const active =
                        linkPage === currentPage;


                    link.classList.toggle(
                        "active",
                        active
                    );


                    if (active) {

                        link.setAttribute(
                            "aria-current",
                            "page"
                        );

                    } else {

                        link.removeAttribute(
                            "aria-current"
                        );

                    }

                });

        }

    }


    /* ==========================================
       CUSTOMER ACCOUNT FUNCTION
    ========================================== */

    function updateCustomerAccount() {

        const account =
            $("customerAccountButton");

        if (!account) return;


        try {

            const loggedIn = JSON.parse(

                localStorage.getItem(

                    "ppowCustomerLoggedIn_v1"

                ) || "false"

            );


            const profile = JSON.parse(

                localStorage.getItem(

                    "ppowCustomerProfile_v1"

                ) || "null"

            );


            if (loggedIn === true) {

                account.href =
                    "customer-account.html";

                account.title =

                    profile?.fullName ||

                    profile?.name ||

                    "Customer Account";

            } else {

                account.href = "login.html";

                account.title = "Login or Sign Up";

            }

        } catch (error) {

            console.error("Account error:", error);

            account.href = "login.html";

        }

    }


    /* ==========================================
       INITIALIZE ORIGINAL PAGE FUNCTIONS
    ========================================== */

    initializeHeader();

    updateCustomerAccount();


    window.addEventListener(

        "pageshow",

        updateCustomerAccount

    );


    window.addEventListener(

        "storage",

        updateCustomerAccount

    );

});



/* ==========================================
   TOUR PACKAGE DETAILS DATABASE
========================================== */

const tourDrawerPackages = {


    /* ======================================
       PUERTO PRINCESA PACKAGE
    ======================================= */

    "puerto-princesa": {

        title: "3D2N Puerto Princesa Getaway",

        price: 8800,

        destination: "Puerto Princesa",

        location: "Puerto Princesa, Palawan",

        duration: "3 Days and 2 Nights",


        /* FIVE PACKAGE PICTURES */

        images: [

            "puerto-princesa-underground-river.jpg",

            "puerto-princesa-city-tour.jpg",

            "honda-bay.png",

            "bakers-hill.jpg",

            "mitra-ranch.jpg"

        ],


        /* PACKAGE DETAILS */

        description:

            "Enjoy a 3-day and 2-night vacation in Puerto Princesa, Palawan. Explore the famous Underground River, discover popular city attractions, and experience the natural beauty and local culture of Puerto Princesa. This package is ideal for families, couples, friends, and group travelers.",





        /* PACKAGE INCLUSIONS */

        inclusions: [

            "3 days and 2 nights hotel accommodation",

            "Puerto Princesa City Tour",

            "Underground River Tour",

            "Airport pick-up and drop-off",

            "Tour transportation",

            "Tour guide assistance",

            "Lunch during Underground River Tour"

        ],


        /* PACKAGE EXCLUSIONS */

        exclusions: [

            "Round-trip airfare",

            "Personal expenses",

            "Optional activities",

            "Meals not specified in the itinerary"

        ]

    },



    /* ======================================
       EL NIDO PACKAGE
    ======================================= */

    "el-nido": {

        title: "3D2N El Nido Tour Package",

        price: 9600,

        destination: "El Nido",

        location: "El Nido, Palawan",

        duration: "3 Days and 2 Nights",


        /* FIVE PACKAGE PICTURES */

        images: [

            "biglagoon.jpg",

            "biglagoon1.jpg",

            "secret-lagoon.png",

            "shimizu-island.jpg",

            "seven-comandos-beach.jpg"

        ],


        /* PACKAGE DETAILS */

        description:

            "Experience a 3-day and 2-night tropical getaway in El Nido, Palawan. Discover breathtaking lagoons, white sand beaches, limestone cliffs, and crystal-clear waters through an exciting island hopping adventure. Enjoy a relaxing vacation surrounded by the natural beauty of El Nido.",





        /* PACKAGE INCLUSIONS */

        inclusions: [

            "3 days and 2 nights hotel accommodation",

            "El Nido Island Hopping Tour A",

            "Boat transportation",

            "Tour guide assistance",

            "Life vest",

            "Lunch during island hopping"

        ],


        /* PACKAGE EXCLUSIONS */

        exclusions: [

            "Round-trip airfare",

            "Personal expenses",

            "Optional kayak rental",

            "Meals not specified in the itinerary"

        ]

    },



    /* ======================================
       CORON PACKAGE
    ======================================= */

    "coron": {

        title: "3D2N Coron Island Discovery",

        price: 6700,

        destination: "Coron",

        location: "Coron, Palawan",

        duration: "3 Days and 2 Nights",


        /* FIVE PACKAGE PICTURES */

        images: [

            "coron1.jpg",

            "coron2.jpg",

            "coron3.jpg",

            "coron4.jpg",

            "coron5.jpg"

        ],


        /* PACKAGE DETAILS */

        description:

            "Discover the beauty of Coron through a 3-day and 2-night island adventure. Explore scenic lakes, beautiful lagoons, coral gardens, and popular town attractions while enjoying the tropical atmosphere of Palawan. This package is suitable for travelers seeking relaxation, adventure, and unforgettable island experiences.",





        /* PACKAGE INCLUSIONS */

        inclusions: [

            "3 days and 2 nights hotel accommodation",

            "Coron Town Tour",

            "Coron Island Hopping Tour",

            "Boat transportation",

            "Airport transfers",

            "Tour guide assistance",

            "Lunch during island hopping"

        ],


        /* PACKAGE EXCLUSIONS */

        exclusions: [

            "Round-trip airfare",

            "Personal expenses",

            "Optional equipment rentals",

            "Meals not specified in the itinerary"

        ]

    }

};



/* ==========================================
   DRAWER AND SLIDER STATE
========================================== */

let selectedDrawerPackage = null;

let selectedDrawerPackageId = null;

let currentPackageImage = 0;

let previousDrawerFocus = null;

let previousBodyOverflow = "";



/* ==========================================
   HELPER FUNCTION
========================================== */

function setDrawerText(id, value) {

    const element =
        document.getElementById(id);

    if (element) {

        element.textContent = value;

    }

}



/* ==========================================
   FORMAT PHILIPPINE PESO
========================================== */

function formatPackagePrice(amount) {

    return new Intl.NumberFormat("en-PH", {

        style: "currency",

        currency: "PHP",

        minimumFractionDigits: 0,

        maximumFractionDigits: 2

    }).format(amount);

}



/* ==========================================
   DISPLAY CURRENT PACKAGE IMAGE
========================================== */

function renderPackageImage() {

    if (!selectedDrawerPackage) return;


    const images =
        selectedDrawerPackage.images;

    const image =
        document.getElementById("drawerImage");

    if (!image || !images.length) return;


    /* DISPLAY SELECTED IMAGE */

    image.src = images[currentPackageImage];

    image.alt =

        selectedDrawerPackage.title +

        " - Picture " +

        (currentPackageImage + 1);


    /* IMAGE FADE ANIMATION */

    image.style.animation = "none";

    void image.offsetWidth;

    image.style.animation =
        "packageImageFade 0.4s ease";


    /* UPDATE IMAGE COUNTER */

    setDrawerText(

        "packageImageCounter",

        `${currentPackageImage + 1} / ${images.length}`

    );


    /* UPDATE ACTIVE DOT */

    document.querySelectorAll(
        "#packageDots .package-dot"
    ).forEach((dot, index) => {

        const active =
            index === currentPackageImage;

        dot.classList.toggle(
            "active",
            active
        );

        dot.setAttribute(

            "aria-pressed",

            String(active)

        );

    });

}



/* ==========================================
   PREVIOUS AND NEXT PICTURE
========================================== */

function changePackageImage(direction) {

    if (!selectedDrawerPackage) return;


    const totalImages =
        selectedDrawerPackage.images.length;

    if (!totalImages) return;


    currentPackageImage =

        (

            currentPackageImage +

            direction +

            totalImages

        ) % totalImages;


    renderPackageImage();

}



/* ==========================================
   SLIDER PAGINATION DOTS
========================================== */

function buildPackageDots() {

    const container =
        document.getElementById("packageDots");

    if (!container || !selectedDrawerPackage) return;


    container.replaceChildren();


    selectedDrawerPackage.images.forEach(
        (image, index) => {

            const dot =
                document.createElement("button");

            dot.type = "button";

            dot.className = "package-dot";


            dot.setAttribute(

                "aria-label",

                `View picture ${index + 1}`

            );


            dot.addEventListener("click", () => {

                currentPackageImage = index;

                renderPackageImage();

            });


            container.appendChild(dot);

        }
    );

}



/* ==========================================
   DISPLAY PACKAGE ITINERARY
========================================== */

function renderPackageItinerary(tour) {
    const container = document.getElementById("drawerItinerary");
    if (!container) return;
    container.replaceChildren();
    const template = document.getElementById("itinerary-" + selectedDrawerPackageId);
    tour.itinerary = [];
    if (!template) return;
    template.content.querySelectorAll("[data-day]").forEach(source => {
        const day = document.createElement("details");
        day.className = "package-itinerary-day";
        const summary = document.createElement("summary");
        const label = document.createElement("span");
        label.className = "itinerary-day-label";
        label.textContent = "Day " + source.dataset.day;
        const arrow = document.createElement("i");
        arrow.className = "bi bi-chevron-down itinerary-chevron";
        arrow.setAttribute("aria-hidden", "true");
        summary.append(label, arrow);
        const content = document.createElement("div");
        content.className = "itinerary-day-content";
        content.append(...Array.from(source.childNodes, node => node.cloneNode(true)));
        day.append(summary, content);
        day.addEventListener("toggle", () => {
            if (day.open) container.querySelectorAll("details[open]").forEach(other => {
                if (other !== day) other.open = false;
            });
        });
        container.append(day);
        tour.itinerary.push({day: label.textContent,
            title: source.querySelector("h4")?.textContent.trim() || "",
            activities: Array.from(source.querySelectorAll("li, p"), el => el.textContent.trim())});
    });
}


/* ==========================================
   DISPLAY INCLUSIONS AND EXCLUSIONS
========================================== */

function renderPackageList(
    containerId,
    items,
    iconClass
) {

    const container =
        document.getElementById(containerId);

    if (!container) return;


    container.replaceChildren();


    items.forEach(item => {

        const li =
            document.createElement("li");


        const icon =
            document.createElement("i");

        icon.className = iconClass;

        icon.setAttribute(
            "aria-hidden",
            "true"
        );


        const text =
            document.createElement("span");

        text.textContent = item;


        li.append(icon, text);

        container.appendChild(li);

    });

}



/* ==========================================
   OPEN TOUR PACKAGE DRAWER
========================================== */

function openTourDrawer(packageId) {

    const tour =
        tourDrawerPackages[packageId];

    if (!tour) return;


    const drawer =
        document.getElementById("tourDrawer");

    const overlay =
        document.getElementById("tourDrawerOverlay");

    if (!drawer) {

        console.error(
            "Tour drawer HTML was not found."
        );

        return;

    }


    /* SAVE SELECTED PACKAGE */

    selectedDrawerPackage = tour;

    selectedDrawerPackageId = packageId;

    currentPackageImage = 0;


    /* SAVE PREVIOUS PAGE STATE */

    if (!drawer.classList.contains("active")) {

        previousDrawerFocus =
            document.activeElement;

        previousBodyOverflow =
            document.body.style.overflow;

    }


    /* ======================================
       PACKAGE TITLE
    ====================================== */

    setDrawerText(

        "drawerTitle",

        tour.title

    );


    /* ======================================
       PACKAGE PRICE
    ====================================== */

    setDrawerText(

        "drawerPrice",

        formatPackagePrice(tour.price)

    );


    /* ======================================
       FOOTER PRICE
    ====================================== */

    setDrawerText(

        "drawerFooterPrice",

        formatPackagePrice(tour.price)

    );


    /* ======================================
       PACKAGE DURATION
    ====================================== */

    setDrawerText(

        "drawerDuration",

        tour.duration

    );


    /* ======================================
       PACKAGE LOCATION
    ====================================== */

    setDrawerText(

        "drawerDestination",

        tour.location

    );


    /* ======================================
       PACKAGE DETAILS
    ====================================== */

    setDrawerText(

        "drawerDescription",

        tour.description

    );


    /* ======================================
       FIVE PICTURE SLIDER
    ====================================== */

    buildPackageDots();

    renderPackageImage();


    /* ======================================
       PACKAGE ITINERARY
    ====================================== */

    renderPackageItinerary(tour);


    /* ======================================
       PACKAGE INCLUSIONS
    ====================================== */

    renderPackageList(

        "drawerInclusions",

        tour.inclusions,

        "bi bi-check-circle-fill"

    );


    /* ======================================
       PACKAGE EXCLUSIONS
    ====================================== */

    renderPackageList(

        "drawerExclusions",

        tour.exclusions,

        "bi bi-x-circle"

    );


    /* ======================================
       PROCEED TO BOOKING LINK
    ====================================== */

    const bookingButton =
        document.getElementById("drawerBookBtn");

    if (bookingButton) {

        bookingButton.href =

            "bookinginformation.html";

    }


    /* ======================================
       SHOW DRAWER
    ====================================== */

    drawer.inert = false;

    drawer.classList.add("active");


    if (overlay) {

        overlay.classList.add("active");

    }


    /* DISABLE BACKGROUND SCROLL */

    document.body.style.overflow = "hidden";


    /* RESET DRAWER SCROLL */

    const drawerContent =
        drawer.querySelector(".tour-drawer-content");

    if (drawerContent) {

        drawerContent.scrollTop = 0;

    }


    /* FOCUS CLOSE BUTTON */

    drawer.querySelector(".drawer-close-btn")
        ?.focus();

}



/* ==========================================
   CLOSE TOUR PACKAGE DRAWER
========================================== */

function closeTourDrawer() {

    const drawer =
        document.getElementById("tourDrawer");

    const overlay =
        document.getElementById("tourDrawerOverlay");


    if (!drawer?.classList.contains("active")) {

        return;

    }


    drawer.classList.remove("active");

    drawer.inert = true;


    if (overlay) {

        overlay.classList.remove("active");

    }


    /* RESTORE BACKGROUND SCROLL */

    document.body.style.overflow =
        previousBodyOverflow;


    /* RESTORE PREVIOUS FOCUS */

    previousDrawerFocus?.focus();

}



/* ==========================================
   SAVE SELECTED TOUR PACKAGE
========================================== */

function saveSelectedTourPackage() {

    if (!selectedDrawerPackage) return false;


    const tour =
        selectedDrawerPackage;


    const packageData = {

        packageId: selectedDrawerPackageId,

        packageName: tour.title,

        destination: tour.destination,

        location: tour.location,

        duration: tour.duration,

        pricePerPerson: tour.price,

        image: tour.images[0],

        images: tour.images,

        description: tour.description,

        itinerary: tour.itinerary,

        inclusions: tour.inclusions,

        exclusions: tour.exclusions

    };


    try {

        sessionStorage.setItem(

            "selectedTourPackage",

            JSON.stringify(packageData)

        );

        return true;

    } catch (error) {

        console.error(

            "Unable to save selected package:",

            error

        );

        return false;

    }

}



/* ==========================================
   INITIALIZE TOUR DRAWER EVENTS
========================================== */

function initializeTourDrawer() {

    const bookingButton =
        document.getElementById("drawerBookBtn");

    if (!bookingButton) return;


    /* PREVENT DUPLICATE EVENT LISTENER */

    if (bookingButton.dataset.initialized === "true") {

        return;

    }

    bookingButton.dataset.initialized = "true";


    /* PROCEED TO BOOKING */

    bookingButton.addEventListener("click", event => {

        if (!selectedDrawerPackage) {

            event.preventDefault();

            return;

        }


        const saved = saveSelectedTourPackage();

        if (!saved) {

            event.preventDefault();

            alert(

                "Unable to save your selected package. Please try again."

            );

        }

    });

}



/* ==========================================
   KEYBOARD CONTROLS
========================================== */

document.addEventListener("keydown", event => {

    const drawer =
        document.getElementById("tourDrawer");


    if (!drawer?.classList.contains("active")) {

        return;

    }


    /* ESCAPE TO CLOSE */

    if (event.key === "Escape") {

        closeTourDrawer();

        return;

    }


    /* PREVIOUS PICTURE */

    if (event.key === "ArrowLeft") {

        event.preventDefault();

        changePackageImage(-1);

    }


    /* NEXT PICTURE */

    if (event.key === "ArrowRight") {

        event.preventDefault();

        changePackageImage(1);

    }


    /* KEEP KEYBOARD FOCUS INSIDE DRAWER */

    if (event.key === "Tab") {

        const focusable = [

            ...drawer.querySelectorAll(

                "button:not([disabled]), a[href], summary"

            )

        ];


        if (!focusable.length) return;


        const first =
            focusable[0];

        const last =
            focusable[focusable.length - 1];


        if (

            event.shiftKey &&

            document.activeElement === first

        ) {

            event.preventDefault();

            last.focus();

        } else if (

            !event.shiftKey &&

            document.activeElement === last

        ) {

            event.preventDefault();

            first.focus();

        }

    }

});



/* ==========================================
   EXPOSE FUNCTIONS FOR HTML ONCLICK
========================================== */

window.openTourDrawer = openTourDrawer;

window.closeTourDrawer = closeTourDrawer;

window.changePackageImage = changePackageImage;



/* ==========================================
   INITIALIZE PACKAGE DRAWER
========================================== */

if (document.readyState === "loading") {

    document.addEventListener(

        "DOMContentLoaded",

        initializeTourDrawer

    );

} else {

    initializeTourDrawer();

}
