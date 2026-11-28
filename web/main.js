(() => {
  "use strict";

  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const panels = [...document.querySelectorAll('[role="tabpanel"]')];
  const carousel = document.querySelector("#play");
  const indicators = [...carousel.querySelectorAll("[data-slide]")];
  let rotationTimer;

  function scheduleRotation() {
    clearTimeout(rotationTimer);
    if (document.hidden || carousel.querySelector(".phone:hover, :focus-visible")) return;
    rotationTimer = setTimeout(() => {
      const current = tabs.findIndex((tab) => tab.getAttribute("aria-selected") === "true");
      selectMode(tabs[(current + 1) % tabs.length]);
    }, 2000);
  }

  function selectMode(tab) {
    tabs.forEach((item) => {
      const selected = item === tab;
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    panels.forEach((panel) => {
      panel.hidden = panel.id !== tab.getAttribute("aria-controls");
    });
    indicators.forEach((indicator) => {
      if (indicator.dataset.slide === tab.dataset.mode) indicator.setAttribute("aria-current", "true");
      else indicator.removeAttribute("aria-current");
    });
    scheduleRotation();
  }

  indicators.forEach((indicator) => {
    indicator.addEventListener("click", () => {
      selectMode(tabs.find((tab) => tab.dataset.mode === indicator.dataset.slide));
    });
  });
  carousel.querySelectorAll(".phone").forEach((phone) => {
    phone.addEventListener("mouseenter", () => clearTimeout(rotationTimer));
    phone.addEventListener("mouseleave", scheduleRotation);
  });
  // Keep focused controls and links from disappearing during keyboard use.
  carousel.addEventListener("focusin", scheduleRotation);
  carousel.addEventListener("focusout", () => queueMicrotask(scheduleRotation));
  document.addEventListener("visibilitychange", scheduleRotation);
  scheduleRotation();

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectMode(tab));
    tab.addEventListener("keydown", (event) => {
      let next;
      if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = tabs.length - 1;
      if (next === undefined) return;
      event.preventDefault();
      selectMode(tabs[next]);
      tabs[next].focus();
    });
  });
})();
