
function animateCounter(element, target) {
    const duration = 1500;
    const startTime = performance.now();

    function update(currentTime) {
        const progress = Math.min(
            (currentTime - startTime) / duration, 1
        );

        const current = Math.floor(target * progress);

        element.textContent = current.toLocaleString("id-ID");

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = target.toLocaleString("id-ID");
        }
    }

    requestAnimationFrame(update);
}
