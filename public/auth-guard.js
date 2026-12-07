/* ==========================================================
   AUTH GUARD: booking pages are for signed-in CUSTOMERS only.
   Guests and visitors without an account are sent to login.html.
   Load this file in the <head> of every booking page.
========================================================== */
(function () {
    "use strict";

    var html = document.documentElement;

    /* Hide the page until the server confirms the user */
    html.style.visibility = "hidden";

    var page = window.location.pathname.split("/").pop() || "index.html";
    var target = "login.html?reason=booking&next=" + encodeURIComponent(page);

    fetch("/laravel-e-commerce/public/api/session", { cache: "no-store" })
        .then(function (response) {
            return response.json();
        })
        .then(function (data) {
            if (data.logged_in && data.role === "customer") {
                html.style.visibility = "";
                return;
            }
            window.location.replace(target);
        })
        .catch(function () {
            window.location.replace(target);
        });
})();
