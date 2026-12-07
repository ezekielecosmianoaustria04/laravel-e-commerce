document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================
       ROOM DATA
    ========================================== */

    const rooms = [...document.querySelectorAll("#slideArt img")];


    /* ==========================================
       BED DATA
    ========================================== */

    const beds = [

        { id: "single", label: "Single Bed", add: 500, width: 70 },

        { id: "double", label: "Double Size Bed", add: 700, width: 100 },

        { id: "full", label: "Full Size Bed", add: 800, width: 110 },

        { id: "queen", label: "Queen Size Bed", add: 1000, width: 130 },

        { id: "king", label: "King Size Bed", add: 1300, width: 150 },

        { id: "family", label: "Family Size Bed", add: 1600, width: 190 }

    ];


    /* ==========================================
       SETTINGS AND STATE
    ========================================== */

    const MAX_BEDS = 20;

    const MAX_ADDONS = 5;

    const DISCOUNT = 0.15;

    const state = {

        slide: 0,

        bed: "single",

        qty: 1,

        addons: [],

        rooms: 1

    };

    const $ = id => document.getElementById(id);

    const peso = amount => new Intl.NumberFormat("en-PH", {

        style: "currency",

        currency: "PHP",

        minimumFractionDigits: 0,

        maximumFractionDigits: 2

    }).format(amount);

    const getBed = id => beds.find(bed => bed.id === id);


    /* ==========================================
       HEADER - SAME AS HOMEPAGE
    ========================================== */

    const headerSearchToggle = $("headerSearchToggle");

    const headerSearchForm = $("headerSearchForm");

    const headerSearchInput = $("home-location-search");

    const headerSearchResults = $("home-search-results");

    const mobileMenuToggle = $("mobileMenuToggle");

    const mainNavigation = $("mainNavigation");

    const customerAccountButton = $("customerAccountButton");


    /* HEADER SEARCH DESTINATIONS */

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

    ].map(name => ({

        name,

        page: ["Vietnam", "Japan"].includes(name)

            ? "beyond-philippines.html"

            : "local-destinations.html"

    }));


    /* ==========================================
       TOGGLE SEARCH
    ========================================== */

    function toggleHeaderSearch(open) {

        headerSearchForm.hidden = !open;

        headerSearchToggle.setAttribute(
            "aria-expanded",
            String(open)
        );

        headerSearchToggle.querySelector("i").className =

            open ? "bi bi-x-lg" : "bi bi-search";

        if (open) {

            toggleMobileMenu(false);

            headerSearchInput.focus();

            renderHeaderResults();

        } else {

            headerSearchResults.hidden = true;

        }

    }

    headerSearchToggle.addEventListener("click", () => {

        toggleHeaderSearch(headerSearchForm.hidden);

    });


    /* ==========================================
       MOBILE MENU
    ========================================== */

    function toggleMobileMenu(open) {

        mainNavigation.classList.toggle("open", open);

        mobileMenuToggle.setAttribute(
            "aria-expanded",
            String(open)
        );

        mobileMenuToggle.querySelector("i").className =

            open ? "bi bi-x-lg" : "bi bi-list";

        if (open) {

            toggleHeaderSearch(false);

        }

    }

    mobileMenuToggle.addEventListener("click", () => {

        toggleMobileMenu(

            !mainNavigation.classList.contains("open")

        );

    });


    /* ==========================================
       LIVE HEADER SEARCH
    ========================================== */

    function renderHeaderResults() {

        const query = headerSearchInput.value

            .trim()

            .toLowerCase();

        headerSearchResults.replaceChildren();

        if (!query) {

            headerSearchResults.hidden = true;

            return;

        }

        const matches = destinations.filter(destination =>

            destination.name.toLowerCase().includes(query)

        );

        headerSearchResults.hidden = false;

        if (!matches.length) {

            const message = document.createElement("p");

            message.textContent = "No matching destinations.";


            headerSearchResults.appendChild(message);

            return;

        }

        matches.forEach(destination => {

            const link = document.createElement("a");

            link.href = destination.page;

            link.textContent = destination.name;



            headerSearchResults.appendChild(link);

        });

    }

    headerSearchInput.addEventListener(

        "input",

        renderHeaderResults

    );

    headerSearchForm.addEventListener("submit", event => {

        event.preventDefault();

        const query = headerSearchInput.value

            .trim()

            .toLowerCase();

        if (!query) return;

        const exact = destinations.find(destination =>

            destination.name.toLowerCase() === query

        );

        const matches = destinations.filter(destination =>

            destination.name.toLowerCase().includes(query)

        );

        if (exact) {

            window.location.href = exact.page;

        } else if (matches.length === 1) {

            window.location.href = matches[0].page;

        } else {

            renderHeaderResults();

        }

    });


    /* ==========================================
       CLOSE SEARCH AND MOBILE MENU
    ========================================== */

    document.addEventListener("click", event => {

        if (!event.target.closest(".header-search-wrapper")) {

            toggleHeaderSearch(false);

        }

        if (!event.target.closest(".ppow-header")) {

            toggleMobileMenu(false);

        }

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            toggleHeaderSearch(false);

            toggleMobileMenu(false);

        }

    });


    /* ==========================================
       CUSTOMER ACCOUNT
    ========================================== */

    function updateCustomerAccount() {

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

                customerAccountButton.href =

                    "customer-account.html";

                customerAccountButton.title =

                    profile?.fullName ||

                    profile?.name ||

                    "Customer Account";

            } else {

                customerAccountButton.href = "login.html";

                customerAccountButton.title = "Login or Sign Up";

            }

        } catch (error) {

            customerAccountButton.href = "login.html";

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


    /* ==========================================
       ROOM SLIDER
    ========================================== */

    rooms.forEach((image, index) => {
        const refresh = () => {
            if (state.slide === index) renderSlide();
        };
        image.addEventListener("error", refresh);
        image.addEventListener("load", refresh);
    });

    function renderSlide() {

        const room = rooms[state.slide];

        rooms.forEach((image, index) => {
            image.hidden = index !== state.slide;
        });
        $("roomImageFallback").hidden = !(room.complete && !room.naturalWidth);
        room.hidden = !$("roomImageFallback").hidden;

        [...$("pagination").children].forEach((button, index) => {

            button.setAttribute(

                "aria-selected",

                String(index === state.slide)

            );

        });

        renderPrice();

    }


    /* ==========================================
       CHANGE ROOM
    ========================================== */

    function goTo(index) {

        state.slide =

            (index + rooms.length) % rooms.length;

        renderSlide();

    }

    $("prevBtn").addEventListener("click", () => {

        goTo(state.slide - 1);

    });

    $("nextBtn").addEventListener("click", () => {

        goTo(state.slide + 1);

    });


    /* ==========================================
       PAGINATION
    ========================================== */

    function buildPagination() {

        const pagination = $("pagination");

        pagination.replaceChildren();

        rooms.forEach((room, index) => {

            const button = document.createElement("button");

            button.type = "button";

            button.setAttribute("role", "tab");

            button.setAttribute(

                "aria-label",

                `Room ${index + 1}: ${room.alt}`

            );

            button.addEventListener("click", () => {

                goTo(index);

            });

            pagination.appendChild(button);

        });

    }


    /* ==========================================
       KEYBOARD NAVIGATION
    ========================================== */

    document.addEventListener("keydown", event => {

        if (

            event.target.closest(
                "input, select, textarea, button, a"
            )

        ) return;

        if (event.key === "ArrowLeft") {

            goTo(state.slide - 1);

        }

        if (event.key === "ArrowRight") {

            goTo(state.slide + 1);

        }

    });


    /* ==========================================
       ROOM SEARCH
    ========================================== */

    function searchRoom() {

        const query = $("roomSearch").value

            .trim()

            .toLowerCase();

        const status = $("roomSearchStatus");

        if (!query) {

            status.textContent = "Enter a room type.";

            return;

        }

        const index = rooms.findIndex(room =>

            room.alt.toLowerCase().includes(query)

        );

        if (index >= 0) {

            goTo(index);

            status.textContent =

                `${rooms[index].alt} found.`;

            status.classList.remove("is-success", "is-error");
            status.classList.add("is-success");

        } else {

            status.textContent = "No matching room found.";

            status.classList.remove("is-success", "is-error");
            status.classList.add("is-error");

        }

    }

    $("searchBtn").addEventListener("click", searchRoom);

    $("roomSearch").addEventListener("keydown", event => {

        if (event.key === "Enter") {

            event.preventDefault();

            searchRoom();

        }

    });


    /* ==========================================
       BUILD BED OPTIONS
    ========================================== */

    function buildBeds() {

        const select = $("bedSelect");

        select.replaceChildren();

        beds.forEach(bed => {

            select.add(new Option(bed.label, bed.id));

        });

        select.value = state.bed;

        select.addEventListener("change", () => {

            state.bed = select.value;

            renderPrice();

        });

    }


    /* ==========================================
       MAIN BED QUANTITY
    ========================================== */

    function setQty(quantity) {

        state.qty = Math.min(

            MAX_BEDS,

            Math.max(1, quantity)

        );

        $("qty").textContent = state.qty;

        $("qtyMinus").disabled = state.qty <= 1;

        $("qtyPlus").disabled = state.qty >= MAX_BEDS;

        $("qtyMsg").textContent =

            state.qty >= MAX_BEDS

                ? `Maximum of ${MAX_BEDS} main beds.`

                : "";

        renderPrice();

    }

    $("qtyMinus").addEventListener("click", () => {

        setQty(state.qty - 1);

    });

    $("qtyPlus").addEventListener("click", () => {

        setQty(state.qty + 1);

    });


    /* ==========================================
       ADD ANOTHER BED
    ========================================== */

    $("addBedBtn").addEventListener("click", () => {

        if (state.addons.length >= MAX_ADDONS) return;

        state.addons.push({

            bed: "single",

            qty: 1

        });

        renderAddons();

    });


    /* ==========================================
       RENDER ADD-ONS
    ========================================== */

    function renderAddons() {

        const list = $("addonList");

        list.replaceChildren();

        state.addons.forEach((addon, index) => {

            const row = document.createElement("div");

            row.className = "addon-item";

            row.append($("addonTemplate").content.firstElementChild.cloneNode(true));
            const item = row.firstElementChild;
            row.className = item.className;
            row.replaceChildren(...item.childNodes);
            row.querySelector(".addon-item-head strong").textContent = `Additional Bed ${index + 1}`;
            const options = row.querySelector(".addon-select");
            beds.forEach(bed => options.add(new Option(`${bed.label} (+${peso(bed.add)})`, bed.id)));
            options.value = addon.bed;

            const select = row.querySelector(".addon-select");

            const minus = row.querySelector(".a-minus");

            const plus = row.querySelector(".a-plus");

            const output = row.querySelector("output");

            const cost = row.querySelector(".addon-cost");

            const remove = row.querySelector(".remove-btn");


            function updateAddon() {

                output.textContent = addon.qty;

                minus.disabled = addon.qty <= 1;

                plus.disabled = addon.qty >= MAX_BEDS;

                cost.textContent =

                    `Additional cost: ${peso(
                        getBed(addon.bed).add * addon.qty
                    )}`;

                renderPrice();

            }


            /* CHANGE ADDITIONAL BED SIZE */

            select.addEventListener("change", () => {

                addon.bed = select.value;

                updateAddon();

            });


            /* INCREASE ADDITIONAL BEDS */

            plus.addEventListener("click", () => {

                if (addon.qty < MAX_BEDS) {

                    addon.qty++;

                    updateAddon();

                }

            });


            /* DECREASE ADDITIONAL BEDS */

            minus.addEventListener("click", () => {

                if (addon.qty > 1) {

                    addon.qty--;

                    updateAddon();

                }

            });


            /* REMOVE ADDITIONAL BED */

            remove.addEventListener("click", () => {

                state.addons.splice(index, 1);

                renderAddons();

            });

            list.appendChild(row);

            updateAddon();

        });


        const addButton = $("addBedBtn");

        addButton.disabled =

            state.addons.length >= MAX_ADDONS;

        addButton.innerHTML = addButton.disabled

            ? `<i class="bi bi-check-circle"></i>
               Maximum Add-ons Reached`

            : `<i class="bi bi-plus-circle"></i>
               Add Another Bed`;

        renderPrice();

    }


    /* ==========================================
       PRICE COMPUTATION
    ========================================== */

    function addonCost() {

        return state.addons.reduce((sum, addon) => {

            return sum +

                getBed(addon.bed).add * addon.qty;

        }, 0);

    }

    function calculatePrice() {

        const base = Number(rooms[state.slide].dataset.price);

        const mainExtra =

            Math.max(0, state.qty - 1) *

            getBed(state.bed).add;

        const extras = mainExtra + addonCost();

        const subtotal = base + extras;

        const discount = subtotal * DISCOUNT;

        const unit = subtotal - discount;

        const total = unit * state.rooms;

        return {

            base,

            extras,

            discount,

            unit,

            total

        };

    }


    /* ==========================================
       DISPLAY PRICE
    ========================================== */

    function renderPrice() {

        const amounts = calculatePrice();

        $("basePrice").textContent = peso(amounts.base);

        $("extraPrice").textContent = peso(amounts.extras);

        $("discountPrice").textContent =

            "−" + peso(amounts.discount);

        $("price").textContent = peso(amounts.unit);

        $("total").textContent = peso(amounts.total);

        const count = state.addons.reduce(

            (sum, addon) => sum + addon.qty,

            0

        );

        $("bedNote").textContent = count > 0

            ? `${count} additional bed(s): +${peso(
                addonCost()
            )} before discount.`

            : "Click Add Another Bed to customize your room.";

        $("roomsMsg").textContent = "";

    }


    /* ==========================================
       BOOKING INFORMATION
    ========================================== */

    $("bookBtn").addEventListener("click", () => {

        const room = rooms[state.slide];

        const amounts = calculatePrice();

        const bookingData = {

            roomName: room.alt,

            roomImage: room.getAttribute("src"),

            roomPrice: Number(room.dataset.price),

            bedSize: getBed(state.bed).label,

            bedQuantity: state.qty,

            additionalBeds: state.addons.map(addon => ({

                bedSize: getBed(addon.bed).label,

                quantity: addon.qty,

                price: getBed(addon.bed).add

            })),

            numberOfRooms: state.rooms,

            extraPrice: amounts.extras,

            discount: amounts.discount,

            total: amounts.total,

            createdAt: new Date().toISOString()

        };

        try {

            localStorage.setItem(

                "ppowHotelBooking_v1",

                JSON.stringify(bookingData)

            );

            $("roomsMsg").classList.remove("is-success", "is-error");
            $("roomsMsg").classList.add("is-success");

            $("roomsMsg").textContent =

                "Room selection saved successfully.";

            window.location.href = "bookinginformation.html";

        } catch (error) {

            $("roomsMsg").classList.remove("is-success", "is-error");
            $("roomsMsg").classList.add("is-error");

            $("roomsMsg").textContent =

                "Unable to save your room selection.";

        }

    });


    /* ==========================================
       INITIALIZE
    ========================================== */

    if ($("roomTotal")) $("roomTotal").textContent = rooms.length;

    buildPagination();

    buildBeds();

    renderSlide();

    setQty(1);

    renderAddons();

    updateCustomerAccount();
    headerSearchResults.hidden = true;

    document.querySelectorAll(".company-logo img, .customer-avatar-btn img").forEach(image => {
        const fallback = () => {
            image.hidden = true;
            if (image.nextElementSibling) image.nextElementSibling.hidden = false;
        };
        image.addEventListener("error", fallback);
        if (image.complete && !image.naturalWidth) fallback();
    });
});
