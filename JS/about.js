
(() => {
    const facilityTrack = document.getElementById("facilityTrack");
    const facilityNext = document.getElementById("facilityNext");
    const facilityPrev = document.getElementById("facilityPrev");

    if (!facilityTrack || !facilityNext || !facilityPrev) {
        console.error("MediNova carousel: Elements not found.");
        return;
    }

    const images = Array.from(facilityTrack.querySelectorAll("img"));

    let currentIndex = 0;

    function getVisibleCount() {
        if (window.innerWidth <= 600) return 1;
        if (window.innerWidth <= 900) return 2;
        return 3;
    }

    function moveCarousel() {
        const visible = getVisibleCount();
        const maxIndex = Math.max(0, images.length - visible);

        currentIndex = Math.max(0, Math.min(currentIndex, maxIndex));

        const imageWidth = images[0].getBoundingClientRect().width;
        const gap = parseFloat(getComputedStyle(facilityTrack).gap) || 0;

        facilityTrack.style.transform =
            `translateX(-${currentIndex * (imageWidth + gap)}px)`;
    }

    facilityNext.addEventListener("click", () => {
        const maxIndex = images.length - getVisibleCount();

        currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;

        moveCarousel();
    });

    facilityPrev.addEventListener("click", () => {
        const maxIndex = images.length - getVisibleCount();

        currentIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;

        moveCarousel();
    });

    window.addEventListener("resize", moveCarousel);

    moveCarousel();

    console.log("MediNova carousel initialized successfully.");
})();
