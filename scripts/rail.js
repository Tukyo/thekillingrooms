console.log("[Rail] Script loaded");

// CONFIG
const SELECTED_CLASS = "is-selected";

// FLOW
// A featured item above a rail of thumbnails, shared by the screenshots and the videos. The first thumbnail starts selected, since the
// page opens with it featured. Clicking another thumbnail selects it; clicking the selected one again calls onReselect, if the section has one
function createRail(sectionId, onSelect, onReselect) {
    const thumbs = Array.from(document.querySelectorAll("#" + sectionId + " li button"));
    let currentIndex = 0;

    if (thumbs.length === 0) {
        console.error("[Rail] No thumbnails found in #" + sectionId);
    }

    function select(index) {
        currentIndex = index;

        thumbs.forEach(function (thumb, thumbIndex) {
            thumb.classList.toggle(SELECTED_CLASS, thumbIndex === index);
        });

        onSelect(thumbs[index], index);
    }

    thumbs.forEach(function (thumb, index) {
        thumb.addEventListener("click", function () {
            if (index === currentIndex) {
                if (onReselect) { onReselect(); }

                return;
            }

            select(index);
        });
    });

    thumbs[0].classList.add(SELECTED_CLASS);

    return {
        getIndex: function () { return currentIndex; },
        select: select
    };
}
