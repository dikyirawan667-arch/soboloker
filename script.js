
/* AUTO SLIDE SOBOLOKER + DOTS */

(function () {

    function initWhySlider() {

        const slider = document.getElementById("why-slider");
        const dotsContainer = document.getElementById("why-dots");

        if (!slider || !dotsContainer) return;

        const slides = slider.querySelectorAll(".why-slide");

        if (slides.length <= 1) return;

        let currentSlide = 0;
        let autoSlide;

        // Membuat titik navigasi
        dotsContainer.innerHTML = "";

        slides.forEach((slide, index) => {

            const dot = document.createElement("button");

            dot.className = "why-dot";
            dot.type = "button";
            dot.setAttribute("aria-label", "Slide " + (index + 1));

            dot.addEventListener("click", function () {
                showSlide(index);
                startAutoSlide();
            });

            dotsContainer.appendChild(dot);

        });

        const dots = dotsContainer.querySelectorAll(".why-dot");

        // Menampilkan slide
        function showSlide(index) {

            currentSlide = index;

            slider.style.transform =
                `translateX(-${currentSlide * 100}%)`;

            dots.forEach((dot, i) => {
                dot.classList.toggle("active", i === currentSlide);
            });

        }

        // Otomatis bergeser setiap 4 detik
        function startAutoSlide() {

            clearInterval(autoSlide);

            autoSlide = setInterval(function () {

                let nextSlide = (currentSlide + 1) % slides.length;

                showSlide(nextSlide);

            }, 4000);

        }

        showSlide(0);
        startAutoSlide();

    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initWhySlider);
    } else {
        initWhySlider();
    }

})();
