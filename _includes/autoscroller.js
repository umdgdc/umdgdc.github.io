// Autoscrolls all eligible horizontal scrollviews
// Autoscrolling pauses while the user hovers over, touches, or wheel-scrolls the scrollview

const scrollSpeed = 0.5; // pixels per frame

document.querySelectorAll(".hscroll").forEach((scrollview) => {
    let paused = false;
    let position = scrollview.scrollLeft;

    const pause = () => (paused = true);
    const resume = () => (paused = false);

    const loopWidth = () => {
        const clone = scrollview.querySelector(".is-clone");
        return clone ? clone.offsetLeft - scrollview.firstElementChild.offsetLeft : 0;
    };

    const wrap = (value, width) => ((value % width) + width) % width;

    scrollview.addEventListener("mouseenter", pause);
    scrollview.addEventListener("mouseleave", resume);
    scrollview.addEventListener("touchstart", pause, { passive: true });
    scrollview.addEventListener("touchend", resume);
    scrollview.addEventListener("touchcancel", resume);

    scrollview.addEventListener("wheel", (e) => {
        pause();

        const width = loopWidth();
        if (!width || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;

        e.preventDefault(); // don't scroll the page too
        const delta = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaY;
        scrollview.scrollLeft = wrap(scrollview.scrollLeft - delta, width);
    }, { passive: false });

    function updateClones() {
        // start fresh so we measure only the originals
        scrollview.querySelectorAll(".is-clone").forEach((el) => el.remove());

        if (scrollview.scrollWidth <= scrollview.clientWidth) return;

        [...scrollview.children].forEach((card) => {
            const clone = card.cloneNode(true);
            clone.classList.add("is-clone");
            clone.setAttribute("aria-hidden", "true");
            clone.tabIndex = -1; // skip duplicates when tabbing
            scrollview.appendChild(clone);
        });
    }

    updateClones();

    let timer;
    window.addEventListener("resize", () => {
        clearTimeout(timer);
        timer = setTimeout(updateClones, 150);
    });

    function step() {
        const width = loopWidth();

        if (paused || !width) {
            position = scrollview.scrollLeft;
        } else {
            position = wrap(position + scrollSpeed, width);
            scrollview.scrollLeft = position;
        }
        requestAnimationFrame(step);
    }
    step();
});