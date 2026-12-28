// Autoscrolls all eligible horizontal scrollviews
// Autoscrolling stops if the user tries to manually scroll or if they hover over the scrollview

const scrollSpeed = 0.5; // pixels per frame

document.querySelectorAll(".hscroll").forEach((scrollview) => {
    let paused = false;
    let position = scrollview.scrollLeft;

    const pause = () => (paused = true);
    const resume = () => (paused = false);

    scrollview.addEventListener("mouseenter", pause);
    scrollview.addEventListener("mouseleave", resume);
    scrollview.addEventListener("touchstart", pause);
    scrollview.addEventListener("touchend", resume);
    scrollview.addEventListener("wheel", pause);

    scrollview.addEventListener("wheel", (e) => {
        if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) 
            return;

        e.preventDefault(); // don't scroll the page too
        const half = scrollview.scrollWidth / 2;
        const step = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaY;
        scrollview.scrollLeft = (scrollview.scrollLeft - step + half) % half;
    }, { passive: false });

    function step() {
        if (paused) {
            position = scrollview.scrollLeft;
        } else {
            position += scrollSpeed;
            if (position >= scrollview.scrollWidth / 2) position = 0;
            scrollview.scrollLeft = position;
        }
        requestAnimationFrame(step);
    }
    step();
});