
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


/* =================================
   SOBOLOKER TESTIMONI AUTO SLIDER
================================= */

document.addEventListener("DOMContentLoaded", function () {

    const track = document.getElementById("testimonialTrack");
    const dotsContainer = document.getElementById("testimonialDots");
    const prev = document.getElementById("testimonialPrev");
    const next = document.getElementById("testimonialNext");

    if (!track || !dotsContainer || !prev || !next) {
        console.error("Elemen slider testimoni tidak ditemukan!");
        return;
    }

    const cards = track.querySelectorAll(".testimonial-card");
    const total = cards.length;

    if (total <= 1) return;

    let index = 0;
    let timer;

    // Buat indikator
    dotsContainer.innerHTML = "";

    cards.forEach((card, i) => {
        const dot = document.createElement("button");
        dot.className = "testimonial-dot";

        dot.addEventListener("click", function () {
            goToSlide(i);
            restartSlider();
        });

        dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll(".testimonial-dot");

    function goToSlide(i) {
        index = (i + total) % total;

        track.style.transform = "translateX(-" + (index * 100) + "%)";

        dots.forEach((dot, n) => {
            dot.classList.toggle("active", n === index);
        });
    }

    function startSlider() {
        timer = setInterval(function () {
            goToSlide(index + 1);
        }, 3000);
    }

    function restartSlider() {
        clearInterval(timer);
        startSlider();
    }

    next.addEventListener("click", function () {
        goToSlide(index + 1);
        restartSlider();
    });

    prev.addEventListener("click", function () {
        goToSlide(index - 1);
        restartSlider();
    });

    // Geser dengan jari
    let startX = 0;

    track.addEventListener("touchstart", function (e) {
        startX = e.touches[0].clientX;
    }, { passive: true });

    track.addEventListener("touchend", function (e) {
        const endX = e.changedTouches[0].clientX;
        const distance = startX - endX;

        if (Math.abs(distance) > 50) {
            goToSlide(index + (distance > 0 ? 1 : -1));
            restartSlider();
        }
    }, { passive: true });

    // Jalankan slider
    goToSlide(0);
    startSlider();

    console.log("SoboLoker testimonial slider aktif!");
});
