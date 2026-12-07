"use strict";

/* ==========================================
   SETTINGS
========================================== */

/* reCAPTCHA SITE KEY (public, safe to show). It must match the SECRET key
   in config/config.php. This is Google's TEST key. Replace it when going live. */
const RECAPTCHA_SITE_KEY = "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI";

/* Browser flags used by customer-account.js (kept so old pages still work).
   The REAL login check is done on the server (PHP session). */
const CUSTOMER_SESSION_KEY = "ppowCustomerLoggedIn_v1";
const CUSTOMER_PROFILE_KEY = "ppowCustomerProfile_v1";

/* ==========================================
   RECAPTCHA (Google reCAPTCHA web SDK)
   The SDK loads with ?render=explicit, so we draw the boxes ourselves.
========================================== */

let loginCaptchaId = null;
let signupCaptchaId = null;

/* Google calls this function when the reCAPTCHA SDK is ready */
window.onRecaptchaLoad = function () {
    renderCaptchas();
};

/* Draw a reCAPTCHA box once. The sign up box is drawn only when it is
   visible, because boxes drawn inside hidden areas show up blank. */
function renderCaptchas() {
    if (!window.grecaptcha || typeof grecaptcha.render !== "function") {
        return;
    }

    const loginBox = document.getElementById("loginRecaptcha");
    const signupBox = document.getElementById("signupRecaptcha");
    const signupVisible = signupBox && signupBox.offsetParent !== null;

    try {
        if (loginBox && loginCaptchaId === null) {
            loginCaptchaId = grecaptcha.render(loginBox, {
                sitekey: RECAPTCHA_SITE_KEY,
            });
        }

        if (signupBox && signupVisible && signupCaptchaId === null) {
            signupCaptchaId = grecaptcha.render(signupBox, {
                sitekey: RECAPTCHA_SITE_KEY,
            });
        }
    } catch (error) {
        console.error("reCAPTCHA render error:", error);
    }
}

function getCaptchaResponse(widgetId) {
    try {
        return widgetId === null ? "" : grecaptcha.getResponse(widgetId);
    } catch (error) {
        return "";
    }
}

/* Captcha tokens can be used only once, so reset after each attempt */
function resetCaptcha(widgetId) {
    try {
        if (widgetId !== null) grecaptcha.reset(widgetId);
    } catch (error) {
        console.error("reCAPTCHA reset error:", error);
    }
}

/* ==========================================
   HELPER: send data to the PHP API
========================================== */

async function postJson(url, data) {
    const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data || {}),
        credentials: "same-origin",
    });

    let body = {};

    try {
        body = await response.json();
    } catch (error) {
        body = { success: false, message: "Server error. Please try again." };
    }

    return { ok: response.ok, body: body };
}

function saveStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

/* ==========================================
   INITIALIZE LOGIN AND SIGN UP
========================================== */

document.addEventListener("DOMContentLoaded", () => {
    const loginTab = document.getElementById("loginTab");
    const signupTab = document.getElementById("signupTab");

    const loginPanel = document.getElementById("loginPanel");
    const signupPanel = document.getElementById("signupPanel");

    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");

    const formTitle = document.getElementById("formTitle");
    const formSubtitle = document.getElementById("formSubtitle");

    const messageBox = document.getElementById("message");

    if (
        !loginTab ||
        !signupTab ||
        !loginPanel ||
        !signupPanel ||
        !loginForm ||
        !signupForm ||
        !formTitle ||
        !formSubtitle ||
        !messageBox
    ) {
        console.error("Login initialization failed. Missing HTML elements.");
        return;
    }

    /* ==========================================
       MESSAGES
    ========================================== */

    function showMessage(text, type = "error") {
        messageBox.textContent = text;
        messageBox.classList.remove("error", "success");
        messageBox.classList.add(type);
        messageBox.hidden = false;

        messageBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    function clearMessage() {
        messageBox.textContent = "";
        messageBox.hidden = true;
        messageBox.classList.remove("error", "success");
    }

    /* ==========================================
       SWITCH LOGIN AND SIGN UP
    ========================================== */

    function switchForm(type) {
        clearMessage();

        const isSignup = type === "signup";

        loginPanel.hidden = isSignup;
        signupPanel.hidden = !isSignup;

        loginTab.classList.toggle("active", !isSignup);
        signupTab.classList.toggle("active", isSignup);
        loginTab.setAttribute("aria-selected", String(!isSignup));
        signupTab.setAttribute("aria-selected", String(isSignup));

        if (isSignup) {
            formTitle.textContent = "Create Account";
            formSubtitle.textContent =
                "Sign up and start your travel adventure.";
            renderCaptchas();
        } else {
            formTitle.textContent = "Welcome!";
            formSubtitle.textContent = "Log in to your account to continue.";
        }
    }

    loginTab.addEventListener("click", () => switchForm("login"));
    signupTab.addEventListener("click", () => switchForm("signup"));

    document.querySelectorAll("[data-switch]").forEach((button) => {
        button.addEventListener("click", () =>
            switchForm(button.dataset.switch),
        );
    });

    /* ==========================================
       SHOW AND HIDE PASSWORD
    ========================================== */

    document.querySelectorAll(".toggle-password").forEach((button) => {
        button.addEventListener("click", () => {
            const passwordInput = document.getElementById(
                button.dataset.target,
            );

            if (!passwordInput) return;

            const isPassword = passwordInput.type === "password";

            passwordInput.type = isPassword ? "text" : "password";
            button.textContent = isPassword ? "Hide" : "Show";
            button.setAttribute(
                "aria-label",
                isPassword ? "Hide password" : "Show password",
            );
        });
    });

    /* ==========================================
       OTP (5-DIGIT CODE) BOXES
    ========================================== */

    const OTP_LENGTH = 5;
    const OTP_RESEND_COOLDOWN_MS = 30 * 1000;

    const otpForm = document.getElementById("otpForm");
    const otpBoxes = Array.from(document.querySelectorAll(".otp-digit"));
    const otpSentTo = document.getElementById("otpSentTo");
    const otpResend = document.getElementById("otpResend");
    const otpCancel = document.getElementById("otpCancel");
    const otpDevHint = document.getElementById("otpDevHint");

    let resendAvailableAt = 0;

    function getOtpValue() {
        return otpBoxes.map((box) => box.value).join("");
    }

    function clearOtpBoxes() {
        otpBoxes.forEach((box) => {
            box.value = "";
        });
    }

    otpBoxes.forEach((box, index) => {
        box.addEventListener("input", () => {
            box.value = box.value.replace(/\D/g, "").slice(-1);

            if (box.value && index < otpBoxes.length - 1) {
                otpBoxes[index + 1].focus();
            }
        });

        box.addEventListener("keydown", (event) => {
            if (event.key === "Backspace" && !box.value && index > 0) {
                otpBoxes[index - 1].focus();
            }
        });

        box.addEventListener("paste", (event) => {
            event.preventDefault();

            const digits = (event.clipboardData.getData("text") || "")
                .replace(/\D/g, "")
                .slice(0, OTP_LENGTH);

            digits.split("").forEach((digit, i) => {
                otpBoxes[i].value = digit;
            });

            otpBoxes[Math.min(digits.length, OTP_LENGTH - 1)].focus();
        });
    });

    /* Show or hide the code step (hides the login form while asking for the code) */
    function showOtpStep(show) {
        Array.from(loginPanel.children).forEach((element) => {
            if (element !== otpForm) {
                element.hidden = show;
            }
        });

        otpForm.hidden = !show;

        if (show) {
            clearOtpBoxes();
            otpBoxes[0].focus();
        }
    }

    /* Show the code step after the server checked the password */
    function startOtpStep(data) {
        otpSentTo.textContent = data.masked_phone || "";
        resendAvailableAt = Date.now() + OTP_RESEND_COOLDOWN_MS;

        if (otpDevHint) {
            otpDevHint.hidden = !data.dev_code;
            otpDevHint.textContent = data.dev_code
                ? "TEST MODE code: " + data.dev_code
                : "";
        }

        showOtpStep(true);
        showMessage("Verification code sent.", "success");
    }

    /* Save the browser flags and go to the right page */
    /* Page to return to after login (for example, the booking page).
       Only plain page names like "guestinformation.html" are allowed. */
    function getNextPage() {
        const next =
            new URLSearchParams(window.location.search).get("next") || "";
        return /^[A-Za-z0-9_-]+\.html$/.test(next) ? next : "";
    }

    function completeLogin(user) {
        if (user.role === "customer") {
            saveStorage(CUSTOMER_SESSION_KEY, true);
            saveStorage(CUSTOMER_PROFILE_KEY, {
                id: null,
                name: user.name || "Customer",
                fullName: user.name || "Customer",
                email: user.email || "",
                contactNo: user.contact_no || "",
                role: "customer",
                loggedInAt: new Date().toISOString(),
            });
        } else {
            localStorage.removeItem(CUSTOMER_PROFILE_KEY);
            saveStorage(CUSTOMER_SESSION_KEY, false);
        }

        const next = getNextPage();

        /* Customers go back to the page they wanted (booking). Admins go to admin.html. */
        window.location.href =
            user.role === "customer" && next
                ? next
                : user.redirect || "index.html";
    }

    otpForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        clearMessage();

        const entered = getOtpValue();

        if (!/^\d{5}$/.test(entered)) {
            showMessage("Please enter the 5-digit code.");
            return;
        }

        const { body } = await postJson(
            "/laravel-e-commerce/public/api/verify_otp",
            { code: entered },
        );

        /* Sign up finished: the account is saved. Ask the user to log in now. */
        if (body.signup_done) {
            showOtpStep(false);
            switchForm("login");
            showMessage(
                body.message ||
                    "Account created successfully! You may now log in.",
                "success",
            );
            return;
        }

        if (!body.success) {
            showMessage(body.message || "Incorrect code. Please try again.");

            /* Session ended or too many tries: go back and log in again */
            if (body.restart) {
                showOtpStep(false);
            }

            return;
        }

        completeLogin(body);
    });

    otpResend.addEventListener("click", async () => {
        clearMessage();

        const wait = resendAvailableAt - Date.now();

        if (wait > 0) {
            showMessage(
                "Please wait " +
                    Math.ceil(wait / 1000) +
                    " seconds before requesting a new code.",
            );
            return;
        }

        const { body } = await postJson(
            "/laravel-e-commerce/public/api/resend_otp",
            {},
        );

        if (!body.success) {
            showMessage(body.message || "Unable to send a new code.");
            return;
        }

        resendAvailableAt = Date.now() + OTP_RESEND_COOLDOWN_MS;
        clearOtpBoxes();
        startOtpStep(body);
    });

    otpCancel.addEventListener("click", async () => {
        await postJson("/laravel-e-commerce/public/api/logout", {});
        showOtpStep(false);
        clearMessage();
        resetCaptcha(loginCaptchaId);
    });

    /* ==========================================
       LOGIN FORM (admin and customer)
    ========================================== */

    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        clearMessage();

        const email = document
            .getElementById("loginEmail")
            .value.trim()
            .toLowerCase();
        const password = document.getElementById("loginPassword").value;
        const captcha = getCaptchaResponse(loginCaptchaId);

        if (loginCaptchaId === null) {
            showMessage(
                "reCAPTCHA did not load. Please check your internet connection and refresh the page.",
            );
            return;
        }

        if (!captcha) {
            showMessage("Please complete the reCAPTCHA first.");
            return;
        }

        if (!email || !password) {
            showMessage("Please enter your email address and password.");
            return;
        }

        const { body } = await postJson(
            "/laravel-e-commerce/public/api/login",
            { email, password, captcha },
        );

        resetCaptcha(loginCaptchaId);

        if (!body.success) {
            showMessage(body.message || "Unable to log in. Please try again.");
            return;
        }

        /* Password was correct. Now ask for the 5-digit code. */
        startOtpStep(body);
    });

    /* ==========================================
       SIGN UP FORM (customers)
    ========================================== */

    signupForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        clearMessage();

        const fullName = document.getElementById("fullName").value.trim();
        const email = document
            .getElementById("signupEmail")
            .value.trim()
            .toLowerCase();
        const contactNo = document.getElementById("contactNo").value.trim();
        const password = document.getElementById("signupPassword").value;
        const confirmPassword =
            document.getElementById("confirmPassword").value;
        const captcha = getCaptchaResponse(signupCaptchaId);

        if (signupCaptchaId === null) {
            showMessage(
                "reCAPTCHA did not load. Please check your internet connection and refresh the page.",
            );
            return;
        }

        if (!captcha) {
            showMessage("Please complete the reCAPTCHA first.");
            return;
        }

        if (!fullName || !email || !password || !confirmPassword) {
            showMessage("Please complete all required fields.");
            return;
        }

        const { body } = await postJson(
            "/laravel-e-commerce/public/api/register",
            {
                fullName,
                email,
                contactNo,
                password,
                confirmPassword,
                captcha,
            },
        );

        resetCaptcha(signupCaptchaId);

        if (!body.success) {
            showMessage(
                body.message ||
                    "Unable to create your account. Please try again.",
            );
            return;
        }

        /* Step 1 done: the code was sent. Show the code box on the login tab. */
        signupForm.reset();
        switchForm("login");
        startOtpStep(body);
    });

    /* ==========================================
       FORGOT PASSWORD AND SOCIAL LOGIN (not yet connected)
    ========================================== */

    const forgotPassword = document.getElementById("forgotPassword");

    if (forgotPassword) {
        forgotPassword.addEventListener("click", () => {
            showMessage(
                "Password recovery is not yet available. Please contact the travel agency.",
            );
        });
    }

    document.querySelectorAll(".social-btn").forEach((button) => {
        button.addEventListener("click", () => {
            showMessage(
                button.dataset.provider +
                    " authentication is not yet connected.",
            );
        });
    });

    /* CONTINUE AS GUEST: browse only, no booking */
    const guestBtn = document.getElementById("guestBtn");

    if (guestBtn) {
        guestBtn.addEventListener("click", async () => {
            const { body } = await postJson(
                "/laravel-e-commerce/public/api/guest",
                {},
            );

            if (!body.success) {
                showMessage("Unable to continue as guest. Please try again.");
                return;
            }

            saveStorage(CUSTOMER_SESSION_KEY, false);
            localStorage.removeItem(CUSTOMER_PROFILE_KEY);
            window.location.href = "index.html";
        });
    }

    /* DEFAULT DISPLAY (opens Sign Up if the link asks for it) */
    const startTab = new URLSearchParams(window.location.search).get("tab");
    switchForm(startTab === "signup" ? "signup" : "login");

    /* Came here from a booking page: explain why sign in is needed */
    if (
        new URLSearchParams(window.location.search).get("reason") === "booking"
    ) {
        showMessage("Please sign in or register to continue your booking.");
    }

    /* In case the reCAPTCHA SDK finished loading before this script ran */
    renderCaptchas();
});
