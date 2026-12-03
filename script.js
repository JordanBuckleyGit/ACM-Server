// Shared behaviour for every page: mobile menu, nav shadow and back-to-top button.
// Home-page-only parts (contact highlight) are skipped on other pages.
// Smooth scrolling for in-page links is handled by CSS (scroll-behavior).

const nav = document.querySelector(".nav-container");
const hamburger = document.getElementById("hamburger");
const navBar = document.getElementById("nav-bar");
const backToTop = document.querySelector(".back-to-top");

/* Mobile menu ------------------------------------------------------------ */

if (nav && hamburger && navBar) {
    const desktopQuery = window.matchMedia("(min-width: 72em)");

    function setMenuOpen(open) {
        const isDesktop = desktopQuery.matches;
        const isOpen = isDesktop || open;

        navBar.classList.toggle("active", !isDesktop && open);
        navBar.inert = !isDesktop && !open;

        hamburger.setAttribute("aria-expanded", String(isOpen));
        hamburger.setAttribute(
            "aria-label",
            !isDesktop && isOpen ? "Close navigation" : "Open navigation"
        );
    }

    setMenuOpen(false);

    function closeMenu(returnFocus = false) {
        setMenuOpen(false);

        if (returnFocus) {
            hamburger.focus();
        }
    }

    // Toggle menu
    hamburger.addEventListener("click", () => {
        const isOpen = navBar.classList.contains("active");
        setMenuOpen(!isOpen);
    });

    // Close after following a navigation link
    navBar.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
            closeMenu();
        }
    });

    // Close when clicking outside navigation
    document.addEventListener("click", (event) => {
        if (!nav.contains(event.target)) {
            closeMenu();
        }
    });

    // Close with Escape
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && navBar.classList.contains("active")) {
            closeMenu(true);
        }
    });

    // Reset the mobile menu state when switching to desktop,
    // so it does not unexpectedly reopen when returning to mobile.
    desktopQuery.addEventListener("change", () => {
        setMenuOpen(false);
    });
}

/* Scroll-dependent UI (passive listener, so it never delays scrolling) --- */
function onScroll() {
    nav.classList.toggle("scrolled", window.scrollY > 50);
    backToTop.classList.toggle("show", window.scrollY > 300);
    document.documentElement.classList.toggle("is-scrolled", window.scrollY > 80);
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* Home page: highlight the footer email whenever a "#contact" link is clicked.
   (CSS :target can't do this: it also fires on page load and won't replay
   when the same link is clicked twice.) */
const contact = document.getElementById("contact");

if (contact) {
    document.querySelectorAll('a[href="#contact"]').forEach((link) => {
        link.addEventListener("click", () => contact.classList.add("highlight"));
    });
    // Remove the class when the animation ends so the next click replays it.
    contact.addEventListener("animationend", () => contact.classList.remove("highlight"));
}

/* AUTOMATIC COPYRIGHT YEAR UPDATE */
const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}

