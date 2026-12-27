/* "Also in the app": the list is open in the HTML, so it can be read without
   JavaScript. On phones this script closes it to keep the page short, and the
   visitor opens it with a tap. On wider screens it stays open. */
(function () {
  var folds = document.querySelectorAll("details[data-phone-closed]");
  var phone = window.matchMedia("(max-width: 47.99rem)");

  function update() {
    folds.forEach(function (fold) { fold.open = !phone.matches; });
  }

  phone.addEventListener("change", update);   /* e.g. a tablet is turned */
  update();
})();
