/* Local mobile illustration alternatives; no external dependencies. */
(function () {
  const variants = new Set(["listening-moods.svg", "rediscovery-signals.svg", "musical-connections.svg", "queue-guided-ranking.svg", "playlist-reorder.svg", "playlist-bridges.svg", "playlist-extension.svg", "queue-upcoming.svg", "route-direct.svg", "route-return.svg", "route-append.svg", "continuous-mixing.svg", "queue-actions.svg", "artist-repeats.svg", "bliss-first.svg", "combined-guidance.svg", "preference-learning.svg", "player-library-sync.svg", "queue-library-transfer.svg", "listening-worlds.svg", "local-knowledge.svg"]);
  function prepareFigures() {
    document.querySelectorAll("figure.guide-figure").forEach(function (figure) {
      if (figure.dataset.variantsReady) return;
      const image = figure.querySelector("img");
      if (!image) return;
      figure.dataset.variantsReady = "true";
      const full = image.getAttribute("src");
      if (variants.has(full.split("/").pop())) {
        const mobile = image.cloneNode(false);
        mobile.src = full.replace(/\.svg$/, "-mobile.svg");
        mobile.alt = image.alt;
        mobile.classList.add("figure-mobile");
        image.classList.add("figure-desktop");
        figure.classList.add("figure-has-mobile");
        image.after(mobile);
      }
    });
  }
  if (typeof document$ !== "undefined") document$.subscribe(prepareFigures);
  else if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", prepareFigures);
  else prepareFigures();
})();
