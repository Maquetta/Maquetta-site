  // Язык: выбор из подвала, иначе язык браузера. Без JS страница — на английском.
  (function () {
    var root = document.documentElement;
    var buttons = document.querySelectorAll("footer button[data-lang]");
    function apply(lang) {
      root.lang = lang;
      buttons.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
      });
    }
    var saved = null;
    try { saved = localStorage.getItem("lang"); } catch (e) {}
    apply(saved === "en" || saved === "ru" ? saved : (/^ru\b/i.test(navigator.language || "") ? "ru" : "en"));
    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        apply(b.dataset.lang);
        try { localStorage.setItem("lang", b.dataset.lang); } catch (e) {}
      });
    });
  })();
