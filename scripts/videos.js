console.log("[Videos] Script loaded");

const videoPlayer = document.getElementById("trailers-featured");

if (!videoPlayer) {
    console.error("[Videos] #trailers-featured not found");
}

// CONFIG
const EMBED_URL = "https://www.youtube-nocookie.com/embed/";

// FLOW
// The one player swaps to the clicked video and starts it, so the page only ever loads a single YouTube embed
function playVideo(thumb, index) {
    videoPlayer.src = EMBED_URL + thumb.dataset.video + "?autoplay=1&rel=0";
    videoPlayer.title = thumb.querySelector("img").alt;

    console.log("[Videos] Playing video:", index);
}

// INIT
createRail("trailers", playVideo, null);
