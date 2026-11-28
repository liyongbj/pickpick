(() => {
  "use strict";

  const selector = document.querySelector("#language");
  function matchLanguage(language) {
    if (typeof language !== "string") return undefined;
    const parts = language.toLowerCase().replaceAll("_", "-").split("-");
    if (parts[0] === "zh") {
      if (parts.includes("hant")) return "zh-Hant";
      if (parts.includes("hans")) return "zh-Hans";
      return parts.some((part) => ["tw", "hk", "mo"].includes(part)) ? "zh-Hant" : "zh-Hans";
    }
    return { en: "en-US", ja: "ja", de: "de-DE", es: "es-ES", fr: "fr-FR", ko: "ko", it: "it", pt: "pt-BR" }[parts[0]];
  }

  selector.addEventListener("change", () => {
    location.assign(selector.selectedOptions[0].dataset.url + location.hash);
  });
  if (document.documentElement.dataset.languageEntry !== "true") return;

  let language = "en-US";
  try {
    language = [...(navigator.languages || []), navigator.language].map(matchLanguage).find(Boolean) || "en-US";
  } catch {
    // Keep the English fallback when browser language information is unavailable.
  }
  const option = [...selector.options].find((item) => item.value === language);
  location.replace(option.dataset.url + location.search + location.hash);
})();
