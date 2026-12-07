document.addEventListener("DOMContentLoaded", () => {

    const $ = id => document.getElementById(id);


    /* ==========================================
       HEADER ELEMENTS
    ========================================== */

    const searchToggle = $("headerSearchToggle");
    const form = $("headerSearchForm");
    const input = $("home-location-search");
    const results = $("home-search-results");
    const menu = $("mobileMenuToggle");
    const nav = $("mainNavigation");


    /* ==========================================
       HEADER SEARCH DESTINATIONS
    ========================================== */

    const destinations = [

        "Puerto Princesa",
        "El Nido",
        "Coron",
        "Palawan",
        "Port Barton",
        "Balabac",
        "Baguio",
        "Zambales",
        "Manila",
        "Batangas",
        "Tagaytay",
        "Cebu",
        "Bohol",
        "Boracay",
        "Davao",
        "Siargao",
        "Vietnam",
        "Japan"

    ];


    const page = name =>

        ["Vietnam", "Japan"].includes(name)

            ? "beyond-philippines.html"

            : "local-destinations.html";


    /* ==========================================
       LIVE HEADER SEARCH
    ========================================== */

    function renderHeaderResults() {

        const q = input.value.trim().toLowerCase();

        results.replaceChildren();

        results.hidden = !q;

        results.style.display = q ? "flex" : "none";

        if (!q) return;


        const matches = destinations.filter(n =>

            n.toLowerCase().includes(q)

        );


        if (!matches.length) {

            const p = document.createElement("p");

            p.textContent = "No matching destinations.";

            results.append(p);

        }


        matches.forEach(n => {

            const a = document.createElement("a");

            a.href = page(n);

            a.textContent = n;

            results.append(a);

        });

    }


    /* ==========================================
       TOGGLE HEADER SEARCH
    ========================================== */

    function toggleSearch(open) {

        form.hidden = !open;

        searchToggle.setAttribute(

            "aria-expanded",

            String(open)

        );


        searchToggle.querySelector("i").className =

            open ? "bi bi-x-lg" : "bi bi-search";


        if (open) {

            toggleMenu(false);

            input.focus();

            renderHeaderResults();

        } else {

            results.hidden = true;

            results.style.display = "none";

        }

    }


    /* ==========================================
       MOBILE NAVIGATION
    ========================================== */

    function toggleMenu(open) {

        nav.classList.toggle("open", open);

        nav.classList.toggle("is-open", open);


        menu.setAttribute(

            "aria-expanded",

            String(open)

        );


        menu.querySelector("i").className =

            open ? "bi bi-x-lg" : "bi bi-list";


        if (open) {

            toggleSearch(false);

        }

    }


    searchToggle.addEventListener("click", () => {

        toggleSearch(form.hidden);

    });


    menu.addEventListener("click", () => {

        toggleMenu(

            !nav.classList.contains("open")

        );

    });


    input.addEventListener(

        "input",

        renderHeaderResults

    );


    /* ==========================================
       SEARCH FORM SUBMISSION
    ========================================== */

    form.addEventListener("submit", e => {

        e.preventDefault();

        const q = input.value.trim().toLowerCase();

        if (!q) return;


        const exact = destinations.find(n =>

            n.toLowerCase() === q

        );


        const matches = destinations.filter(n =>

            n.toLowerCase().includes(q)

        );


        if (exact || matches.length === 1) {

            location.href = page(exact || matches[0]);

        } else {

            renderHeaderResults();

        }

    });


    /* ==========================================
       CLOSE SEARCH AND MOBILE MENU
    ========================================== */

    document.addEventListener("click", e => {

        if (!e.target.closest(".header-search-wrapper")) {

            toggleSearch(false);

        }


        if (!e.target.closest(".ppow-header")) {

            toggleMenu(false);

        }

    });


    document.addEventListener("keydown", e => {

        if (e.key === "Escape") {

            toggleSearch(false);

            toggleMenu(false);

        }

    });


    /* ==========================================
       CUSTOMER ACCOUNT
    ========================================== */

    function updateCustomerAccount() {

        const a = $("customerAccountButton");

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


            a.href = loggedIn === true

                ? "customer-account.html"

                : "login.html";


            a.title = loggedIn === true

                ? (

                    profile?.fullName ||

                    profile?.name ||

                    "Customer Account"

                )

                : "Login or Sign Up";


        } catch {

            a.href = "login.html";

        }

    }


    window.addEventListener(

        "pageshow",

        updateCustomerAccount

    );


    window.addEventListener(

        "storage",

        updateCustomerAccount

    );


    updateCustomerAccount();


    /* ==========================================
       READ HOTEL COMPANIES FROM HTML

       EDIT COMPANY PICTURES IN:
       hotelaccommodation1.html

       <template id="companyCatalog">
    ========================================== */

    const companies = Array.from(

        $("companyCatalog")
            .content
            .querySelectorAll("[data-company]"),

        el => ({

            id: el.dataset.company,

            name: el.querySelector("span")
                .textContent.trim(),

            photo: el.querySelector("img")
                .getAttribute("src")

        })

    );


    /* ==========================================
       READ ROOM TYPES FROM HTML

       EDIT ROOM PICTURES IN:
       hotelaccommodation1.html

       <template id="roomCatalog">
    ========================================== */

    const rooms = Array.from(

        $("roomCatalog")
            .content
            .querySelectorAll("[data-room]"),

        el => ({

            id: el.dataset.room,

            name: el.querySelector("span")
                .textContent.trim(),

            photo: el.querySelector("img")
                .getAttribute("src"),

            companies: el.dataset.companies

                .split(",")

                .map(s => s.trim())

        })

    );


    /* ==========================================
       SELECTED ROOM AND HOTEL RATE
    ========================================== */

    let selected = null;

    const rate = 3600;


    /* ==========================================
       PAGE NAVIGATION
    ========================================== */

    function show(id) {

        for (const p of ["roomPage", "companyPage"]) {

            $(p).hidden = p !== id;

        }


        if (id === "companyPage") {

            $("hotel-selection").scrollIntoView({

                block: "start"

            });

        }

    }


    /* ==========================================
       CREATE ROOM AND COMPANY CARDS
    ========================================== */

    function card(label, photo, action) {

        const node = $("cardTemplate")

            .content

            .firstElementChild

            .cloneNode(true);


        const img = node.querySelector("img");

        img.alt = label;


        /* IMAGE FALLBACK */

        img.addEventListener("error", () => {

            img.hidden = true;


            const fallback = document.createElement("span");

            fallback.className = "photo-unavailable";

            fallback.textContent = "Photo unavailable";

            img.after(fallback);

        }, {

            once: true

        });


        /* LOAD IMAGE FROM HTML */

        img.src = photo;


        /* ROOM OR HOTEL NAME */

        node.querySelector(".tag").textContent = label;


        /* CARD CLICK ACTION */

        node.addEventListener("click", action);


        return node;

    }


    /* ==========================================
       HOTEL COMPANY FILTER
    ========================================== */

    companies.forEach(c => {

        $("companyFilter").add(

            new Option(c.name, c.id)

        );

    });


    /* ==========================================
       DISPLAY AVAILABLE ROOMS
    ========================================== */

    function renderRooms() {

        const f = $("companyFilter").value;


        const list = rooms.filter(r =>

            f === "all" ||

            r.companies.includes(f)

        );


        /* DISPLAY ROOM COUNT */

        $("roomCount").textContent =

            list.length + " room types available";


        /* DISPLAY ROOM CARDS */

        $("roomGrid").replaceChildren(

            ...list.map(r =>

                card(

                    r.name,

                    r.photo,

                    () => {

                        selected = r;

                        renderCompanies();

                    }

                )

            )

        );


        show("roomPage");

    }


    /* ==========================================
       DISPLAY AVAILABLE HOTEL COMPANIES
    ========================================== */

    function renderCompanies() {

        if (!selected) return;


        /* SELECTED ROOM NAME */

        $("selectedRoom").textContent = selected.name;


        const f = $("companyFilter").value;


        /* DISPLAY HOTEL COMPANY CARDS */

        $("companyGrid").replaceChildren(

            ...companies

                .filter(c =>

                    selected.companies.includes(c.id) &&

                    (f === "all" || f === c.id)

                )

                .map(c =>

                    card(

                        c.name,

                        c.photo,

                        () => bookHotel(c)

                    )

                )

        );


        show("companyPage");

    }


    /* ==========================================
       SAVE SELECTED HOTEL AND ROOM
    ========================================== */

    function bookHotel(company) {

        const discount = Math.round(rate * .15);


        try {

            sessionStorage.setItem(

                "hotelBooking",

                JSON.stringify({

                    room: selected.name,

                    hotel: company.name,

                    roomRate: rate,

                    hotelAmount: rate,

                    discount,

                    total: rate - discount

                })

            );


            /* PROCEED TO HOTEL DETAILS PAGE */

            location.href = "hotelaccommodation.html";


        } catch {

            alert(

                "Unable to save hotel selection. Please try again."

            );

        }

    }


    /* ==========================================
       HOTEL FILTER EVENT
    ========================================== */

    $("companyFilter").addEventListener(

        "change",

        renderRooms

    );


    /* ==========================================
       BACK TO ROOMS BUTTON
    ========================================== */

    $("backRooms").addEventListener(

        "click",

        renderRooms

    );


    /* ==========================================
       INITIALIZE ROOM DISPLAY
    ========================================== */

    renderRooms();


    /* ==========================================
       COMPANY LOGO AND CUSTOMER AVATAR FALLBACK
    ========================================== */

    document.querySelectorAll(

        ".company-logo img, .customer-avatar-btn img"

    ).forEach(img => {


        const fallback = () => {

            img.hidden = true;


            if (img.nextElementSibling) {

                img.nextElementSibling.hidden = false;

            }

        };


        img.addEventListener(

            "error",

            fallback

        );


        if (img.complete && !img.naturalWidth) {

            fallback();

        }

    });

});