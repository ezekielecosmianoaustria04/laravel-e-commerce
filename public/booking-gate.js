/* ==========================================================
   BOOKING GATE: guests can browse, but "Book Now" and
   "Customize" buttons ask them to sign in first.
   Load this in the <head> of every browse page.
========================================================== */
(function () {
    "use strict";

    var BOOKING_TEXT = /book now|book exclusive|customi[sz]e|reserve/i;
    var BOOKING_HREF =
        /(customized-trip-planner|tripplanner-customized|guestinformation|booking-guests|bookinginformation|payment)\.html/i;

    var sessionState = null; /* filled after the page loads */

    fetch("/laravel-e-commerce/public/api/session", { cache: "no-store" })
        .then(function (r) {
            return r.json();
        })
        .then(function (data) {
            sessionState = data;
        })
        .catch(function () {
            sessionState = { logged_in: false };
        });

    function isBookingTrigger(el) {
        var href = el.getAttribute("href") || "";
        var text = (el.textContent || "").trim();
        return BOOKING_HREF.test(href) || BOOKING_TEXT.test(text);
    }

    function showSignInPrompt(href) {
        var page = href.split("?")[0].split("#")[0].split("/").pop();
        var next = /^[A-Za-z0-9_-]+\.html$/.test(page)
            ? "&next=" + encodeURIComponent(page)
            : "";

        var old = document.getElementById("signInPrompt");
        if (old) old.remove();

        var overlay = document.createElement("div");
        overlay.id = "signInPrompt";
        overlay.setAttribute("role", "dialog");
        overlay.setAttribute("aria-modal", "true");
        overlay.style.cssText =
            "position:fixed;inset:0;background:rgba(0,0,0,.55);display:flex;" +
            "align-items:center;justify-content:center;z-index:99999;padding:16px;";

        overlay.innerHTML =
            '<div style="background:#fff;color:#16365c;border-radius:16px;max-width:380px;width:100%;' +
            'padding:28px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.3);font-family:inherit;">' +
            '<h2 style="margin:0 0 8px;font-size:22px;">Sign in to continue</h2>' +
            '<p style="margin:0 0 22px;font-size:15px;line-height:1.5;">' +
            "Mag-sign in o mag-register muna para makapag-book.</p>" +
            '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">' +
            '<a data-role="signin" href="login.html?reason=booking' +
            next +
            '" ' +
            'style="background:#1fa89a;color:#fff;padding:11px 22px;border-radius:10px;text-decoration:none;font-weight:700;">Sign In</a>' +
            '<a data-role="register" href="login.html?reason=booking&tab=signup' +
            next +
            '" ' +
            'style="background:#16365c;color:#fff;padding:11px 22px;border-radius:10px;text-decoration:none;font-weight:700;">Register</a>' +
            "</div>" +
            '<button type="button" data-role="close" style="margin-top:16px;background:none;border:none;' +
            'color:#526b89;cursor:pointer;font-size:14px;text-decoration:underline;">Not now</button>' +
            "</div>";

        overlay.addEventListener("click", function (e) {
            if (
                e.target === overlay ||
                e.target.getAttribute("data-role") === "close"
            ) {
                overlay.remove();
            }
        });

        document.body.appendChild(overlay);
    }

    /* Capture phase: runs BEFORE the button's own click code */
    document.addEventListener(
        "click",
        function (event) {
            var el = event.target.closest && event.target.closest("a, button");
            if (!el || !isBookingTrigger(el)) return;

            /* Logged-in customers pass through normally */
            if (
                sessionState &&
                sessionState.logged_in &&
                sessionState.role === "customer"
            )
                return;

            event.preventDefault();
            event.stopImmediatePropagation();
            showSignInPrompt(el.getAttribute("href") || "");
        },
        true,
    );
})();
