"use strict";

document.addEventListener("DOMContentLoaded", () => {

    const $ = (id) => document.getElementById(id);

    /* ==========================================
       CONFIGURATION
    ========================================== */

    const GUEST_RATE = 1000;
    const PAYMENT_URL = "payment.html";
    const BOOKING_URL = "bookinginformation.html";


    /* ==========================================
       COMPANY LOGO
    ========================================== */

    const logo = document.querySelector(".company-logo img");

    if (logo) {

        function logoFallback() {
            logo.hidden = true;

            if (logo.nextElementSibling) {
                logo.nextElementSibling.hidden = false;
            }
        }

        logo.addEventListener("error", logoFallback);

        if (logo.complete && !logo.naturalWidth) {
            logoFallback();
        }

    }


    /* ==========================================
       CURRENCY FORMAT
    ========================================== */

    const peso = (amount) =>
        new Intl.NumberFormat("en-PH", {
            style: "currency",
            currency: "PHP",
            minimumFractionDigits: 0,
            maximumFractionDigits: 2,
        }).format(amount);


    /* ==========================================
       DATE FORMAT
    ========================================== */

    const fmt = (value) =>
        new Date(value).toLocaleString("en-PH", {
            dateStyle: "medium",
            timeStyle: "short",
        });


    /* ==========================================
       MOBILE NAVIGATION
    ========================================== */

    const mobileMenu = $("mobileMenuToggle");
    const navigation = $("mainNavigation");

    if (mobileMenu && navigation) {

        mobileMenu.addEventListener("click", () => {

            const isOpen = navigation.classList.toggle("open");

            mobileMenu.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            const icon = mobileMenu.querySelector("i");

            if (icon) {
                icon.className = isOpen
                    ? "bi bi-x-lg"
                    : "bi bi-list";
            }

        });

        document.addEventListener("click", (event) => {

            if (!event.target.closest(".ppow-header")) {

                navigation.classList.remove("open");

                mobileMenu.setAttribute(
                    "aria-expanded",
                    "false"
                );

                const icon = mobileMenu.querySelector("i");

                if (icon) {
                    icon.className = "bi bi-list";
                }

            }

        });

    }


    /* ==========================================
       GET FLIGHT INFORMATION
    ========================================== */

    let flight = null;

    try {

        flight = JSON.parse(
            sessionStorage.getItem("bookingInfo") ||
            localStorage.getItem("ppowFlightDetails_v1") ||
            "null"
        );

    } catch (error) {

        console.error("Unable to read flight details:", error);

    }

    if (!flight) {

        window.location.replace(BOOKING_URL);

        return;

    }


    /* ==========================================
       GET HOTEL BOOKING INFORMATION
    ========================================== */

    let booking = null;

    try {

        booking = JSON.parse(
            localStorage.getItem("ppowHotelBooking_v1") ||
            "null"
        );

    } catch (error) {

        console.error("Unable to read hotel booking:", error);

    }

    const pax = Math.min(
        100,
        Math.max(
            1,
            parseInt(flight.pax, 10) || 1
        )
    );

    const roomTotal = booking
        ? Number(booking.total) || 0
        : 0;


    /* ==========================================
       SUMMARY ROW HELPER
    ========================================== */

    function addSummaryRow(container, label, value) {

        const row = document.createElement("div");
        row.className = "summary-row";

        const labelElement = document.createElement("span");
        labelElement.textContent = label;

        const valueElement = document.createElement("strong");
        valueElement.textContent = value;

        row.append(labelElement, valueElement);
        container.appendChild(row);

    }


    /* ==========================================
       ROOM BOOKING SUMMARY
    ========================================== */

    const roomSummary = $("roomSummary");

    roomSummary.replaceChildren();

    if (booking) {

        const addonCount = (booking.additionalBeds || []).reduce(
            (sum, addon) => sum + (Number(addon.quantity) || 0),
            0
        );

        addSummaryRow(
            roomSummary,
            "Room",
            booking.roomName
        );

        addSummaryRow(
            roomSummary,
            "Bed",
            `${booking.bedSize} × ${booking.bedQuantity}`
        );

        addSummaryRow(
            roomSummary,
            "Additional beds",
            addonCount
        );

        addSummaryRow(
            roomSummary,
            "Rooms",
            booking.numberOfRooms
        );

        $("summaryTotal").textContent = peso(roomTotal);

    } else {

        const message = document.createElement("p");

        message.className = "summary-empty";
        message.textContent = "No room selected.";

        roomSummary.appendChild(message);

    }


    /* ==========================================
       FLIGHT BOOKING SUMMARY
    ========================================== */

    const flightSummary = $("flightSummary");

    flightSummary.replaceChildren();

    addSummaryRow(
        flightSummary,
        "Arrival",
        fmt(flight.arrival)
    );

    addSummaryRow(
        flightSummary,
        "Departure",
        fmt(flight.departure)
    );

    addSummaryRow(
        flightSummary,
        "Pax",
        pax
    );


    /* ==========================================
       AGE CALCULATION
    ========================================== */

    function ageYears(dateStr) {

        if (!dateStr) return NaN;

        const birth = new Date(dateStr + "T00:00:00");
        const today = new Date();

        if (Number.isNaN(birth.getTime())) {
            return NaN;
        }

        let age = today.getFullYear() - birth.getFullYear();

        const month = today.getMonth() - birth.getMonth();

        if (
            month < 0 ||
            (
                month === 0 &&
                today.getDate() < birth.getDate()
            )
        ) {
            age--;
        }

        return age;

    }


    /* ==========================================
       CURRENT DATE
    ========================================== */

    const todayInput = new Date(
        Date.now() -
        new Date().getTimezoneOffset() * 60000
    )
        .toISOString()
        .slice(0, 10);


    /* ==========================================
       GUEST BOOKING SUMMARY
    ========================================== */

    function renderGuestSummary() {

        const cards = [
            ...document.querySelectorAll(".guest-card")
        ];

        const free = cards.filter((card) => {

            const birthdate = card.querySelector(
                '[name="birthdate"]'
            );

            const age = ageYears(birthdate.value);

            return age >= 0 && age <= 2;

        }).length;

        const paying = pax - free;

        const guestFee = paying * GUEST_RATE;

        const totalAmount = roomTotal + guestFee;

        const guestSummary = $("guestSummary");

        guestSummary.replaceChildren();

        addSummaryRow(
            guestSummary,
            "Total guests",
            pax
        );

        addSummaryRow(
            guestSummary,
            "Free (2 yrs & below)",
            free
        );

        addSummaryRow(
            guestSummary,
            "Paying guests",
            paying
        );

        addSummaryRow(
            guestSummary,
            "Guest fee",
            peso(guestFee)
        );

        $("summaryTotal").textContent = peso(totalAmount);

    }


    /* ==========================================
       GENERATE GUEST INFORMATION FORMS
    ========================================== */

    const list = $("guestList");
    const template = $("guestTemplate");

    list.replaceChildren();

    for (let i = 1; i <= pax; i++) {

        const card = document.createElement("article");

        card.className = "guest-card";
        card.dataset.index = i;

        card.appendChild(
            template.content.cloneNode(true)
        );

        card.querySelector("h3").textContent = `Guest ${i}`;

        const birthdate = card.querySelector(
            '[name="birthdate"]'
        );

        birthdate.max = todayInput;

        const badge = card.querySelector(".free-badge");
        const note = card.querySelector(".age-note");


        /* ==========================================
           CHECK FREE TOUR ELIGIBILITY
        ========================================== */

        birthdate.addEventListener("change", () => {

            if (!birthdate.value) {

                badge.hidden = true;
                note.textContent = "";

            } else {

                const age = ageYears(birthdate.value);

                if (!Number.isFinite(age) || age < 0) {

                    badge.hidden = true;

                    note.textContent =
                        "Please enter a valid birthdate.";

                } else {

                    const free = age <= 2;

                    badge.hidden = !free;

                    note.textContent = free
                        ? "This guest is free (2 years old and below)."
                        : `Age: ${age} year(s) old.`;

                }

            }

            renderGuestSummary();

        });

        list.appendChild(card);

    }

    renderGuestSummary();


    /* ==========================================
       STATUS MESSAGE
    ========================================== */

    function showStatus(text, isError = false) {

        const status = $("statusMsg");

        status.textContent = text;

        status.classList.toggle(
            "error",
            Boolean(isError)
        );

        status.hidden = false;

    }


    /* ==========================================
       TERMS AND CONDITIONS AGREEMENT
    ========================================== */

    const agreePolicy = $("agreePolicy");

    const proceedPaymentBtn = $("proceedPaymentBtn");

    const guestForm = $("guestForm");

    const formError = $("formError");

    if (!agreePolicy || !proceedPaymentBtn) {

        showStatus(
            "The policy agreement or payment button is missing.",
            true
        );

        guestForm.addEventListener("submit", (event) => {
            event.preventDefault();
        });

        return;

    }


    /* Disable payment button until policy is accepted */

    proceedPaymentBtn.disabled = !agreePolicy.checked;


    /* Enable or disable button when checkbox changes */

    agreePolicy.addEventListener("change", () => {

        proceedPaymentBtn.disabled = !agreePolicy.checked;

        if (agreePolicy.checked) {

            formError.textContent = "";

        }

    });


    /* ==========================================
       VALIDATE GUEST INFORMATION
    ========================================== */

    guestForm.addEventListener("submit", (event) => {

        event.preventDefault();

        formError.textContent = "";

        $("statusMsg").hidden = true;


        /* Check policy agreement */

        if (!agreePolicy.checked) {

            formError.textContent =
                "Please agree to the Terms and Conditions before proceeding.";

            agreePolicy.focus();

            return;

        }


        /* Get all guest forms */

        const cards = [
            ...list.querySelectorAll(".guest-card")
        ];

        const guests = [];

        if (cards.length !== pax) {

            showStatus(
                "Guest information is incomplete. Please reload the page.",
                true
            );

            return;

        }


        /* Validate each guest */

        for (const card of cards) {

            const get = (name) =>
                card.querySelector(`[name="${name}"]`);

            const fields = [
                "first",
                "last",
                "birthdate",
                "contact",
                "flightNo",
                "flightPhoto",
                "validId"
            ];


            /* Required fields */

            for (const name of fields) {

                const field = get(name);

                const empty = field.type === "file"
                    ? field.files.length === 0
                    : !field.value.trim();

                if (empty) {

                    formError.textContent =
                        `Guest ${card.dataset.index}: Please complete all required fields.`;

                    field.focus();

                    return;

                }

                if (!field.checkValidity()) {

                    formError.textContent =
                        `Guest ${card.dataset.index}: Please enter valid information.`;

                    field.focus();

                    return;

                }

            }


            /* Validate birthdate */

            const age = ageYears(
                get("birthdate").value
            );

            if (!Number.isFinite(age) || age < 0) {

                formError.textContent =
                    `Guest ${card.dataset.index}: Invalid birthdate.`;

                get("birthdate").focus();

                return;

            }


            /* ==========================================
               COLLECT GUEST INFORMATION
            ========================================== */

            guests.push({

                guest: Number(card.dataset.index),

                firstName: get("first").value.trim(),

                middleName: get("middle").value.trim(),

                lastName: get("last").value.trim(),

                birthdate: get("birthdate").value,

                age: age,

                free: age >= 0 && age <= 2,

                contactNo: get("contact").value.trim(),

                flightNo: get("flightNo").value.trim(),

                flightPhotoName:
                    get("flightPhoto").files[0].name,

                validIdName:
                    get("validId").files[0].name

            });

        }


        /* ==========================================
           CALCULATE FINAL PAYMENT
        ========================================== */

        const freeGuests = guests.filter(
            (guest) => guest.free
        ).length;

        const payingGuests = guests.filter(
            (guest) => !guest.free
        ).length;

        const guestFee = payingGuests * GUEST_RATE;

        const totalAmount = roomTotal + guestFee;

        const savedAt = new Date().toISOString();


        /* ==========================================
           PREPARE BOOKING DATA
        ========================================== */

        const guestInformation = {

            guests: guests,

            totalGuests: guests.length,

            freeGuests: freeGuests,

            payingGuests: payingGuests,

            guestRate: GUEST_RATE,

            roomTotal: roomTotal,

            guestFee: guestFee,

            totalAmount: totalAmount,

            policyAccepted: true,

            policyAcceptedAt: savedAt,

            savedAt: savedAt

        };


        /* ==========================================
           POLICY ACCEPTANCE RECORD
        ========================================== */

        const policyAgreement = {

            accepted: true,

            termsAndConditions: true,

            cancellationAndRefundPolicy: true,

            privacyPolicy: true,

            acceptedAt: savedAt

        };


        /* ==========================================
           SAVE GUEST AND POLICY INFORMATION
        ========================================== */

        try {

            localStorage.setItem(
                "ppowGuests_v1",
                JSON.stringify(guestInformation)
            );

            sessionStorage.setItem(
                "ppowPolicyAgreement_v1",
                JSON.stringify(policyAgreement)
            );

            sessionStorage.setItem(
                "ppowPaymentDetails_v1",
                JSON.stringify({

                    totalGuests: guests.length,

                    freeGuests: freeGuests,

                    payingGuests: payingGuests,

                    roomTotal: roomTotal,

                    guestFee: guestFee,

                    totalAmount: totalAmount,

                    policyAccepted: true,

                    createdAt: savedAt

                })
            );

        } catch (error) {

            console.error(
                "Unable to save booking information:",
                error
            );

            showStatus(
                "Unable to save booking information. Please try again.",
                true
            );

            return;

        }


        /* ==========================================
           PROCEED TO PAYMENT PAGE
        ========================================== */

        proceedPaymentBtn.disabled = true;

        proceedPaymentBtn.textContent =
            "Proceeding to Payment...";

        showStatus(
            "Guest information saved successfully. Redirecting to payment...",
            false
        );

        window.location.href = PAYMENT_URL;

    });

});