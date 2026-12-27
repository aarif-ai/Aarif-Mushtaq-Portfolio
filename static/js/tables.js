/* Marks a table that continues past the right edge (.is-cut), so site.css can
   fade that edge. The fade goes away once the visitor reaches the end. */
(function () {
  document.querySelectorAll(".table-wrap").forEach(function (box) {
    function update() {
      box.classList.toggle("is-cut", box.scrollWidth - box.clientWidth - box.scrollLeft > 2);
    }
    box.addEventListener("scroll", update, { passive: true });
    new ResizeObserver(update).observe(box);   /* also runs once at the start */
  });
})();
