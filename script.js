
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

(function () {

    function initTestimonialSlider() {

        const track = document.getElementById("testimonialTrack");
        const dotsContainer = document.getElementById("testimonialDots");
        const prev = document.getElementById("testimonialPrev");
        const next = document.getElementById("testimonialNext");

        if (!track || !dotsContainer || !prev || !next) {
            console.error("Slider testimoni tidak ditemukan!");
            return;
        }

        const cards = track.querySelectorAll(".testimonial-card");
        const total = cards.length;

        if (total < 2) return;

        let current = 0;
        let timer;

        dotsContainer.innerHTML = "";

        cards.forEach((card, i) => {

            const dot = document.createElement("button");

            dot.type = "button";
            dot.className = "testimonial-dot";
            dot.setAttribute("aria-label", "Testimoni " + (i + 1));

            dot.addEventListener("click", function () {
                showSlide(i);
                restart();
            });

            dotsContainer.appendChild(dot);

        });

        const dots = dotsContainer.querySelectorAll(".testimonial-dot");

        function showSlide(index) {

            current = (index + total) % total;

            track.style.transform =
                "translateX(-" + (current * 100) + "%)";

            dots.forEach((dot, i) => {
                dot.classList.toggle("active", i === current);
            });

        }

        function start() {

            clearInterval(timer);

            timer = setInterval(function () {
                showSlide(current + 1);
            }, 3000);

        }

        function restart() {
            start();
        }

        next.addEventListener("click", function () {
            showSlide(current + 1);
            restart();
        });

        prev.addEventListener("click", function () {
            showSlide(current - 1);
            restart();
        });

        // SUPPORT GESER HP
        let startX = 0;

        track.addEventListener("touchstart", function (e) {
            startX = e.touches[0].clientX;
        }, { passive: true });

        track.addEventListener("touchend", function (e) {

            const endX = e.changedTouches[0].clientX;
            const distance = startX - endX;

            if (Math.abs(distance) > 50) {
                showSlide(current + (distance > 0 ? 1 : -1));
                restart();
            }

        }, { passive: true });

        showSlide(0);
        start();

        console.log("SoboLoker Testimoni Slider BERHASIL AKTIF!");

    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initTestimonialSlider);
    } else {
        initTestimonialSlider();
    }

})();

document.getElementById("totalJobsAktif").textContent = jobs.length;
document.getElementById("totalJobsUploaded").textContent = jobs.length;
