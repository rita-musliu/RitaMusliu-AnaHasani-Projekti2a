
(() => {
    const facilityTrack = document.getElementById("facilityTrack");
    const facilityNext = document.getElementById("facilityNext");
    const facilityPrev = document.getElementById("facilityPrev");

    if (!facilityTrack || !facilityNext || !facilityPrev) return;

    const originalImages = Array.from(facilityTrack.children);
    const imageCount = originalImages.length;
    const cloneCount = 3;

    // Clone the last three images and place them before the originals
    const lastClones = originalImages
        .slice(-cloneCount)
        .map(img => img.cloneNode(true));

    // Clone the first three images and place them after the originals
    const firstClones = originalImages
        .slice(0, cloneCount)
        .map(img => img.cloneNode(true));

    lastClones.forEach(img => facilityTrack.prepend(img));
    firstClones.forEach(img => facilityTrack.append(img));

    let currentIndex = cloneCount;
    let isMoving = false;

    function getVisibleFacilities() {
        if (window.innerWidth <= 600) return 1;
        if (window.innerWidth <= 900) return 2;
        return 3;
    }

    function moveCarousel(animate = true) {
        const images = facilityTrack.querySelectorAll("img");
        const imageWidth = images[0].getBoundingClientRect().width;
        const gap = parseFloat(getComputedStyle(facilityTrack).gap) || 0;

        facilityTrack.style.transition = animate
            ? "transform 0.5s ease-in-out"
            : "none";

        facilityTrack.style.transform =
            `translateX(-${currentIndex * (imageWidth + gap)}px)`;
    }

    facilityTrack.addEventListener("transitionend", () => {
        if (currentIndex >= imageCount + cloneCount) {
            currentIndex = cloneCount;
            moveCarousel(false);
        }

        if (currentIndex < cloneCount) {
            currentIndex = imageCount + cloneCount - 1;
            moveCarousel(false);
        }

        isMoving = false;
    });

    facilityNext.addEventListener("click", () => {
        if (isMoving) return;

        isMoving = true;
        currentIndex++;
        moveCarousel();
    });

    facilityPrev.addEventListener("click", () => {
        if (isMoving) return;

        isMoving = true;
        currentIndex--;
        moveCarousel();
    });

    window.addEventListener("resize", () => {
        moveCarousel(false);
    });

    // Initial positioning
    moveCarousel(false);

})();
