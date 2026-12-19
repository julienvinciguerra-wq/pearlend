(() => {
  const video = document.querySelector("#pearl-video");
  const mobileViewport = window.matchMedia("(max-width: 720px)");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const entryScreen = document.querySelector("#entry-screen");
  const volumeSlider = document.querySelector("#volume-slider");
  const audioToggle = document.querySelector("#audio-toggle");
  const cookieButton = document.querySelector("#cookie-button");
  const privacyDialog = document.querySelector("#privacy-dialog");
  const privacyCloseButtons = document.querySelectorAll("#privacy-close, #privacy-dismiss");

  const updateVideoForViewport = () => {
    if (!video) return;
    if (mobileViewport.matches) {
      video.pause();
      video.removeAttribute("src");
      video.load();
      return;
    }

    if (!video.getAttribute("src")) video.src = "background.mp4";
    video.muted = true;
    video.play().catch(() => {});
  };

  const updateAudioControl = () => {
    if (!video || !audioToggle) return;
    const icon = audioToggle.querySelector("i");
    const muted = video.muted || video.volume === 0;
    icon.className = muted ? "fa-solid fa-volume-xmark" : "fa-solid fa-volume-high";
    audioToggle.setAttribute("aria-label", muted ? "Attiva audio" : "Disattiva audio");
  };

  const enterSite = () => {
    if (!video || entryScreen?.classList.contains("is-hidden")) return;
    video.muted = false;
    video.volume = Number(volumeSlider?.value ?? 80) / 100;
    video.play().catch(() => {});
    entryScreen?.classList.add("is-hidden");
    updateAudioControl();
  };

  entryScreen?.addEventListener("pointerdown", enterSite);
  entryScreen?.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    enterSite();
  });
  audioToggle?.addEventListener("click", () => {
    if (!video) return;
    video.muted = !video.muted;
    updateAudioControl();
  });
  volumeSlider?.addEventListener("input", () => {
    if (!video) return;
    video.volume = Number(volumeSlider.value) / 100;
    video.muted = video.volume === 0;
    updateAudioControl();
  });

  cookieButton?.addEventListener("click", () => privacyDialog?.showModal());
  privacyCloseButtons.forEach((button) => {
    button.addEventListener("click", () => privacyDialog?.close());
  });
  privacyDialog?.addEventListener("click", (event) => {
    if (event.target === privacyDialog) privacyDialog.close();
  });
  privacyDialog?.addEventListener("cancel", () => privacyDialog.close());
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && privacyDialog?.open) privacyDialog.close();
  });

  updateVideoForViewport();
  mobileViewport.addEventListener("change", updateVideoForViewport);
  reduceMotion.addEventListener("change", updateVideoForViewport);

  const revealItems = document.querySelectorAll(".content-section, .community-section");
  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
          entry.target.classList.toggle("is-visible", entry.isIntersecting);
      });
    }, { threshold: 0.14 });
    const revealItems = document.querySelectorAll(".content-section, .community-section, .spec-row");

    revealItems.forEach((item) => {
      item.classList.add("reveal");
      observer.observe(item);
    });
  }
})();