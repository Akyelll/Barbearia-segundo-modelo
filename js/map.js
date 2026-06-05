// ==========================
// MAP EXPAND / COLLAPSE
// ==========================

document.addEventListener("DOMContentLoaded", () => {

    const mapContainer = document.querySelector(".map-container");
    const mapTip = document.querySelector(".map-tip");

    if (!mapContainer) return;

    let isExpanded = false;

    const setState = (state) => {
        isExpanded = state;
        mapContainer.classList.toggle("expanded", state);
    };

    const toggleMap = () => {
        setState(!isExpanded);
    };

    mapContainer.addEventListener("click", toggleMap);

    if (mapTip) {
        mapTip.addEventListener("click", (e) => {
            e.stopPropagation(); // evita conflito de clique duplo
            toggleMap();
        });
    }

    document.addEventListener("keydown", (event) => {

        if (event.key !== "Escape") return;

        if (isExpanded) {
            setState(false);
        }

    });

});