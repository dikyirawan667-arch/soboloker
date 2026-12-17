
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
