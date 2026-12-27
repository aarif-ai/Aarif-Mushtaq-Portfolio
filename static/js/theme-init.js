/* Two things that must be settled BEFORE the page is painted: the phone menu
   and a saved theme choice.
   Loaded without `defer` in <head> on purpose: it must run before the
   browser draws anything, otherwise a visitor who chose light would see a
   dark flash first. .has-menu tells site.css that JavaScript works, so phones
   show the menu button instead of all the links; set any later, the page
   would jump up as the links disappear. Keep this file tiny. */
(function () {
  document.documentElement.classList.add("has-menu");
  try {
    var saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") {
      document.documentElement.setAttribute("data-theme", saved);
    }
  } catch (error) {
    /* Storage blocked (private mode, settings): follow the system theme. */
  }
})();
