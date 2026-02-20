/* ===================================================== */
/* ================= INIZIALIZZAZIONE ================== */
/* ===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* ================================================ */
    /* ================= ELEMENTI ===================== */
    /* ================================================ */

    const progressBar = document.getElementById("progress-bar");
    const hamburger = document.getElementById("hamburger");
    const mobileMenu = document.getElementById("mobileMenu");
    const sections = document.querySelectorAll(".section");
    const navLinks = document.querySelectorAll(".nav-desktop a");
    const hero = document.querySelector(".hero");
    const heroTitle = document.querySelector(".hero-content h1");
    const heroText = document.querySelector(".hero-content p");
    const heroBtn = document.querySelector(".btn-primary");

    /* ================================================ */
    /* ================= HERO ANIMATION =============== */
    /* ================================================ */

    function animateHero() {
        heroTitle.style.opacity = 0;
        heroTitle.style.transform = "translateY(40px)";
        heroText.style.opacity = 0;
        heroText.style.transform = "translateY(40px)";
        heroBtn.style.opacity = 0;
        heroBtn.style.transform = "translateY(40px)";

        setTimeout(() => {
            heroTitle.style.transition = "all 1s ease";
            heroTitle.style.opacity = 1;
            heroTitle.style.transform = "translateY(0)";
        }, 200);

        setTimeout(() => {
            heroText.style.transition = "all 1s ease";
            heroText.style.opacity = 1;
            heroText.style.transform = "translateY(0)";
        }, 600);

        setTimeout(() => {
            heroBtn.style.transition = "all 1s ease";
            heroBtn.style.opacity = 1;
            heroBtn.style.transform = "translateY(0)";
        }, 1000);
    }

    animateHero();

    /* ================================================ */
    /* ================= HAMBURGER ==================== */
    /* ================================================ */

    hamburger.addEventListener("click", function () {
        hamburger.classList.toggle("active");
        mobileMenu.classList.toggle("active");
    });

    mobileMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            mobileMenu.classList.remove("active");
            hamburger.classList.remove("active");
        });
    });

    /* ================================================ */
    /* ================= SCROLL PROGRESS ============== */
    /* ================================================ */

    function updateProgressBar() {
        const scrollTop = document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = (scrollTop / scrollHeight) * 100;
        progressBar.style.width = progress + "%";
    }

    window.addEventListener("scroll", updateProgressBar);

    /* ================================================ */
    /* ================= SCROLL REVEAL ================ */
    /* ================================================ */

    const observerOptions = {
        threshold: 0.2
    };

    const sectionObserver = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        section.classList.add("fade-in");
        sectionObserver.observe(section);
    });

    /* ================================================ */
    /* ================= MENU ATTIVO ================== */
    /* ================================================ */

    function setActiveLink() {
        let fromTop = window.scrollY + 200;

        navLinks.forEach(link => {
            let section = document.querySelector(link.getAttribute("href"));

            if (
                section.offsetTop <= fromTop &&
                section.offsetTop + section.offsetHeight > fromTop
            ) {
                link.classList.add("active-link");
            } else {
                link.classList.remove("active-link");
            }
        });
    }

    window.addEventListener("scroll", setActiveLink);

    /* ================================================ */
    /* ================= PARALLAX HERO ================ */
    /* ================================================ */

    function parallaxHero() {
        let offset = window.scrollY;
        hero.style.backgroundPositionY = offset * 0.5 + "px";
    }

    window.addEventListener("scroll", parallaxHero);

    /* ================================================ */
    /* ================= STAGGER ANIMATION ============ */
    /* ================================================ */

    function staggerContent() {
        sections.forEach(section => {
            const elements = section.querySelectorAll("h2, p, li, .icon");

            elements.forEach((el, index) => {
                el.style.opacity = 0;
                el.style.transform = "translateY(30px)";

                setTimeout(() => {
                    el.style.transition = "all 0.8s ease";
                    el.style.opacity = 1;
                    el.style.transform = "translateY(0)";
                }, 200 * index);
            });
        });
    }

    staggerContent();

    /* ================================================ */
    /* ================= SMOOTH SCROLL OFFSET ========= */
    /* ================================================ */

    document.querySelectorAll("a[href^='#']").forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        });
    });

    /* ================================================ */
    /* ================= PERFORMANCE OPTIMIZATION ===== */
    /* ================================================ */

    let ticking = false;

    function onScrollOptimized() {
        if (!ticking) {
            window.requestAnimationFrame(function () {
                updateProgressBar();
                setActiveLink();
                parallaxHero();
                ticking = false;
            });
            ticking = true;
        }
    }

    window.removeEventListener("scroll", updateProgressBar);
    window.removeEventListener("scroll", setActiveLink);
    window.removeEventListener("scroll", parallaxHero);

    window.addEventListener("scroll", onScrollOptimized);

    /* ================================================ */
    /* ================= FADE OUT HEADER ON SCROLL ==== */
    /* ================================================ */

    let lastScroll = 0;
    const header = document.querySelector(".main-header");

    window.addEventListener("scroll", function () {
        let currentScroll = window.pageYOffset;

        if (currentScroll > lastScroll) {
            header.style.transform = "translateY(-100%)";
        } else {
            header.style.transform = "translateY(0)";
        }

        lastScroll = currentScroll;
    });

    /* ================================================ */
    /* ================= FLOATING ICON EFFECT ========= */
    /* ================================================ */

    const icons = document.querySelectorAll(".icon");

    icons.forEach(icon => {
        icon.addEventListener("mouseenter", () => {
            icon.style.transform = "scale(1.2)";
            icon.style.transition = "transform 0.3s ease";
        });

        icon.addEventListener("mouseleave", () => {
            icon.style.transform = "scale(1)";
        });
    });

    /* ================================================ */
    /* ================= CONSOLE BRANDING ============= */
    /* ================================================ */

    console.log("%cCorpo Umano Presentation", "color:#38bdf8;font-size:20px;font-weight:bold;");
    console.log("%cBuilt with cinematic scroll effects 🚀", "color:#a855f7;font-size:14px;");

});
