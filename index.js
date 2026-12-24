function openMenu() {
  document.body.classList += "menu--open"
}
function closeMenu() {
  document.body.classList.remove('menu--open')
}

function googleTranslateElementInit() {
  new google.translate.TranslateElement(
    {
      pageLanguage: "en",
      includedLanguages: "en,es",
      autoDisplay: false,
    },
    "google_translate_element"
  );
}

function translatePage(language, attempts = 30) {
  const select = document.querySelector(".goog-te-combo");

  if (!select && attempts > 0) {
    window.setTimeout(() => translatePage(language, attempts - 1), 500);
    return;
  }

  if (!select) {
    return;
  }

  select.value = language;
  select.dispatchEvent(new Event("change"));
}

document.addEventListener("DOMContentLoaded", () => {
  const isSpanish = document.cookie.includes("googtrans=/en/es");
  const buttons = document.querySelectorAll("[data-translate-button]");

  buttons.forEach((button) => {
    button.textContent = isSpanish ? "English" : "Español";

    button.addEventListener("click", () => {
      const nextLanguage = document.cookie.includes("googtrans=/en/es") ? "en" : "es";
      document.cookie = `googtrans=/en/${nextLanguage}; path=/`;
      closeMenu();
      translatePage(nextLanguage);

      buttons.forEach((translationButton) => {
        translationButton.textContent = nextLanguage === "es" ? "English" : "Español";
      });
    });
  });
});