//Detect whether the device supports hovering
const supportsHover = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
).matches;


//Start a video preview
function playPreview(video) {
    video.play().catch(() => {});
}


//Stop and reset a video preview
function stopPreview(video) {
    video.pause();
    video.classList.remove("isPlaying");
    video.currentTime = 0;
}


//Observe videos entering and leaving the viewport
const previewObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.intersectionRatio >= 0.6) {
            playPreview(entry.target);
        }
        else {
            stopPreview(entry.target);
        }

    });

}, { threshold: 0.6 });


//Find all project cards
const projectCards = document.querySelectorAll(".projectCard");

projectCards.forEach(card => {

    const video = card.querySelector(".projectPreview");

    if (!video) return;

    //Reveal the video once playback begins
    video.addEventListener("playing", () => {
        if (!video.paused) {
            video.classList.add("isPlaying");
        }
    });

    if (supportsHover) {

        //Desktop hover behaviour
        card.addEventListener("mouseenter", () => {
            playPreview(video);
        });

        card.addEventListener("mouseleave", () => {
            stopPreview(video);
        });

    }
    else {

        //Mobile viewport behaviour
        previewObserver.observe(video);

    }

});