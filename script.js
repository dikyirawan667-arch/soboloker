
/* SOBOLOKER HIGHLIGHT SLIDER */

(function () {

    function initWhySlider() {

        const slider = document.getElementById("why-slider");
        const dotsContainer = document.getElementById("why-dots");

        if (!slider || !dotsContainer) {
            console.error("Slider SoboLoker tidak ditemukan!");
            return;
        }

        const slides = slider.querySelectorAll(".why-slide");

        if (slides.length === 0) return;

        let current = 0;
        let timer = null;

        dotsContainer.innerHTML = "";

        const dots = [];

        slides.forEach((slide, index) => {

            const dot = document.createElement("button");

            dot.type = "button";
            dot.className = "why-dot";
            dot.setAttribute("aria-label", "Slide " + (index + 1));

            dot.addEventListener("click", function () {
                showSlide(index);
                startAuto();
            });

            dotsContainer.appendChild(dot);
            dots.push(dot);

        });

        function showSlide(index) {

            current = index;

            slider.style.transform =
                "translateX(-" + (current * 100) + "%)";

            dots.forEach((dot, i) => {
                dot.classList.toggle("active", i === current);
            });

        }

        function startAuto() {

            clearInterval(timer);

            if (slides.length > 1) {
                timer = setInterval(function () {
                    showSlide((current + 1) % slides.length);
                }, 4000);
            }

        }

        showSlide(0);
        startAuto();

    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initWhySlider);
    } else {
        initWhySlider();
    }

})();

```javascript
/* ==========================
   TESTIMONI AUTO SLIDER
========================== */

(function () {
    const track = document.getElementById("testimonialTrack");
    const dotsContainer = document.getElementById("testimonialDots");
    const prev = document.getElementById("testimonialPrev");
    const next = document.getElementById("testimonialNext");

    if (!track || !dotsContainer || !prev || !next) return;

    const cards = track.querySelectorAll(".testimonial-card");
    let currentIndex = 0;
    let autoSlide;

    cards.forEach((_, index) => {
        const dot = document.createElement("button");
        dot.className = "testimonial-dot";
        dot.setAttribute("aria-label", "Testimoni " + (index + 1));

        dot.addEventListener("click", () => {
            showSlide(index);
            restartAutoSlide();
        });

        dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll(".testimonial-dot");

    function showSlide(index) {
        currentIndex = (index + cards.length) % cards.length;

        track.style.transform =
            `translateX(-${currentIndex * 100}%)`;

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentIndex);
        });
    }

    function startAutoSlide() {
        autoSlide = setInterval(() => {
            showSlide(currentIndex + 1);
        }, 4000);
    }

    function restartAutoSlide() {
        clearInterval(autoSlide);
        startAutoSlide();
    }

    next.addEventListener("click", () => {
        showSlide(currentIndex + 1);
        restartAutoSlide();
    });

    prev.addEventListener("click", () => {
        showSlide(currentIndex - 1);
        restartAutoSlide();
    });

    // Geser dengan jari di HP
    let touchStartX = 0;

    track.addEventListener("touchstart", (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    track.addEventListener("touchend", (e) => {
        const touchEndX = e.changedTouches[0].screenX;
        const difference = touchStartX - touchEndX;

        if (Math.abs(difference) > 50) {
            showSlide(currentIndex + (difference > 0 ? 1 : -1));
            restartAutoSlide();
        }
    }, { passive: true });

    showSlide(0);
    startAutoSlide();
})();
