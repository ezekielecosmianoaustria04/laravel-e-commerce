/* ==========================================================
   BEYOND THE PHILIPPINES: packages from the database.
   Shows a card grid and a "Tour Package Details" modal
   (carousel, Day accordions, inclusions, exclusions, price).
========================================================== */
(function () {
    "use strict";

    const CATEGORY =
        (document.currentScript && document.currentScript.dataset.category) ||
        "Beyond the Philippines";
    const API_URL =
        "/laravel-e-commerce/public/api/packages/public?category=" +
        encodeURIComponent(CATEGORY);
    let packages = [];
    let slides = [];
    let slideIndex = 0;
    let slideTimer = null;
    let paused = false;

    function esc(value) {
        return String(value == null ? "" : value)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function peso(value) {
        return (
            "₱" +
            Number(value || 0).toLocaleString("en-PH", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
            })
        );
    }

    function durationText(p) {
        const d = p.days,
            n = p.nights;
        return `${d} Day${d === 1 ? "" : "s"} / ${n} Night${n === 1 ? "" : "s"}`;
    }

    function coverImage(p) {
        return p.images.length ? p.images[0].url : "discover.jpg";
    }

    /* ---------- Page section (cards) ---------- */
    function buildSection() {
        const section = document.createElement("section");
        section.className = "db-packages";
        section.id = "dbPackages";
        section.hidden = true;
        section.innerHTML = `
      <div class="db-packages-inner">
        <p class="db-packages-eyebrow">${esc(CATEGORY)}</p>
        <h2>Our Tour Packages</h2>
        <div class="db-package-grid" id="dbPackageGrid"></div>
      </div>`;
        const anchor = document.getElementById("dbPackageAnchor");
        if (anchor) {
            anchor.replaceWith(section);
        } else {
            (document.querySelector("main") || document.body).prepend(section);
        }
        return section;
    }

    function renderCards() {
        const section = document.getElementById("dbPackages") || buildSection();
        const grid = document.getElementById("dbPackageGrid");
        section.hidden = packages.length === 0;
        grid.innerHTML = packages
            .map(
                (p) => `
        <article class="db-package-card">
          <div class="db-package-img"><img src="${esc(coverImage(p))}" alt="${esc(p.name)}" onerror="this.src='discover.jpg'"></div>
          <div class="db-package-body">
            <p class="db-package-country">${esc(p.country_name || p.location || CATEGORY)}</p>
            <h3>${esc(p.name)}</h3>
            <p class="db-package-duration">${esc(durationText(p))}</p>
            <p class="db-package-price"><small>Starting from / person</small> <strong>${peso(p.price)}</strong></p>
            <button type="button" class="db-package-btn" data-pkg-id="${p.id}">View Details</button>
          </div>
        </article>`,
            )
            .join("");
    }

    /* ---------- Modal ---------- */
    function buildModal() {
        const modal = document.createElement("div");
        modal.className = "pkg-modal";
        modal.id = "pkgModal";
        modal.hidden = true;
        modal.innerHTML = `
      <div class="pkg-modal-card" role="dialog" aria-modal="true" aria-labelledby="pkgTitle">
        <div class="pkg-modal-head">
          <h3>Tour Package Details</h3>
          <button type="button" class="pkg-close" id="pkgClose" aria-label="Close">&times;</button>
        </div>
        <div class="pkg-scroll">
          <div class="pkg-carousel">
            <img id="pkgSlideImg" src="discover.jpg" alt="">
            <button type="button" class="pkg-nav pkg-prev" id="pkgPrev" aria-label="Previous picture">&lsaquo;</button>
            <button type="button" class="pkg-nav pkg-next" id="pkgNext" aria-label="Next picture">&rsaquo;</button>
            <span class="pkg-count" id="pkgCount"></span>
          </div>
          <div class="pkg-dots-row">
            <div class="pkg-dots" id="pkgDots"></div>
            <button type="button" class="pkg-pause" id="pkgPause" aria-label="Pause slideshow">&#10074;&#10074;</button>
          </div>
          <div class="pkg-body">
            <p class="pkg-country" id="pkgCountryName"></p>
            <h2 class="pkg-title" id="pkgTitle"></h2>
            <p class="pkg-duration" id="pkgDuration"></p>
            <p class="pkg-desc" id="pkgDesc"></p>
            <div class="pkg-accordion" id="pkgAccordion"></div>
            <div class="pkg-lists">
              <div>
                <h4>Inclusions</h4>
                <ul id="pkgInclusions"></ul>
              </div>
              <div>
                <h4>Exclusions</h4>
                <ul id="pkgExclusions"></ul>
              </div>
            </div>
          </div>
        </div>
        <div class="pkg-footer">
          <div>
            <small>Starting from / person</small>
            <strong id="pkgPrice"></strong>
          </div>
          <a class="pkg-book-btn" href="guestinformation.html">Proceed to Booking</a>
        </div>
      </div>`;
        document.body.appendChild(modal);
        return modal;
    }

    function lines(text) {
        return String(text || "")
            .split(/\r?\n/)
            .map((s) => s.trim())
            .filter(Boolean);
    }

    function listItems(items, emptyText) {
        return items.length
            ? items.map((i) => `<li>${esc(i)}</li>`).join("")
            : `<li class="pkg-empty">${emptyText}</li>`;
    }

    function showSlide(index) {
        if (!slides.length) return;
        slideIndex = (index + slides.length) % slides.length;
        document.getElementById("pkgSlideImg").src = slides[slideIndex].url;
        document.getElementById("pkgCount").textContent =
            `${slideIndex + 1} / ${slides.length}`;
        document.querySelectorAll("#pkgDots .pkg-dot").forEach((dot, i) => {
            dot.classList.toggle("is-active", i === slideIndex);
        });
    }

    function startSlideshow() {
        stopSlideshow();
        slideTimer = setInterval(() => {
            if (!paused) showSlide(slideIndex + 1);
        }, 4000);
    }

    function stopSlideshow() {
        if (slideTimer) clearInterval(slideTimer);
        slideTimer = null;
    }

    function openDetails(p) {
        const modal = document.getElementById("pkgModal") || buildModal();
        slides = p.images.length ? p.images : [{ url: "discover.jpg" }];

        document.getElementById("pkgDots").innerHTML = slides
            .map(
                (_, i) =>
                    `<button type="button" class="pkg-dot" data-dot="${i}" aria-label="Picture ${i + 1}"></button>`,
            )
            .join("");
        showSlide(0);
        paused = false;
        document.getElementById("pkgPause").innerHTML = "&#10074;&#10074;";

        document.getElementById("pkgCountryName").textContent =
            p.country_name || p.location || CATEGORY;
        document.getElementById("pkgTitle").textContent = p.name;
        document.getElementById("pkgDuration").textContent = durationText(p);
        document.getElementById("pkgDesc").textContent = p.description;
        document.getElementById("pkgPrice").textContent = peso(p.price);

        document.getElementById("pkgAccordion").innerHTML = p.itinerary.length
            ? p.itinerary
                  .map(
                      (d, i) => `
            <details class="pkg-day" ${i === 0 ? "open" : ""}>
              <summary>
                <span>Day ${d.day || i + 1}${d.title ? ": " + esc(d.title) : ""}</span>
              </summary>
              <ul>${
                  lines(d.description)
                      .map((l) => `<li>${esc(l)}</li>`)
                      .join("") || '<li class="pkg-empty">No details yet.</li>'
              }</ul>
            </details>`,
                  )
                  .join("")
            : `<p class="pkg-empty">No itinerary added yet.</p>`;

        document.getElementById("pkgInclusions").innerHTML = listItems(
            p.inclusions,
            "None listed.",
        );
        document.getElementById("pkgExclusions").innerHTML = listItems(
            p.exclusions,
            "None listed.",
        );

        modal.hidden = false;
        document.body.classList.add("pkg-modal-open");
        startSlideshow();
    }

    function closeDetails() {
        const modal = document.getElementById("pkgModal");
        if (!modal) return;
        modal.hidden = true;
        document.body.classList.remove("pkg-modal-open");
        stopSlideshow();
    }

    function bindEvents() {
        document.addEventListener("click", (e) => {
            const viewBtn = e.target.closest("[data-pkg-id]");
            if (viewBtn) {
                const p = packages.find(
                    (x) => String(x.id) === viewBtn.dataset.pkgId,
                );
                if (p) openDetails(p);
                return;
            }
            if (e.target.closest("#pkgClose")) return closeDetails();
            if (e.target.id === "pkgModal") return closeDetails();
            if (e.target.closest("#pkgPrev")) return showSlide(slideIndex - 1);
            if (e.target.closest("#pkgNext")) return showSlide(slideIndex + 1);
            const dot = e.target.closest("[data-dot]");
            if (dot) return showSlide(Number(dot.dataset.dot));
            if (e.target.closest("#pkgPause")) {
                paused = !paused;
                const btn = document.getElementById("pkgPause");
                btn.innerHTML = paused ? "&#9654;" : "&#10074;&#10074;";
                btn.setAttribute(
                    "aria-label",
                    paused ? "Play slideshow" : "Pause slideshow",
                );
            }
        });

        document.addEventListener("keydown", (e) => {
            const modal = document.getElementById("pkgModal");
            if (e.key === "Escape" && modal && !modal.hidden) closeDetails();
        });
    }

    async function load() {
        try {
            const res = await fetch(API_URL, { cache: "no-store" });
            const data = await res.json();
            packages = data.success ? data.packages : [];
        } catch (err) {
            console.warn("Could not load packages:", err);
            packages = [];
        }
        renderCards();
    }

    document.addEventListener("DOMContentLoaded", () => {
        bindEvents();
        load();
    });
})();
