
/* AUTO SLIDE KENAPA SOBOLOKER */

document.addEventListener("DOMContentLoaded", function () {

    const slider = document.getElementById("why-slider");

    if (!slider) return;

    const slides = slider.querySelectorAll(".why-slide");

    if (slides.length <= 1) return;

    let currentSlide = 0;

    setInterval(function () {

        currentSlide = (currentSlide + 1) % slides.length;

        slider.style.transform =
            `translateX(-${currentSlide * 100}%)`;

    }, 4000);

});
