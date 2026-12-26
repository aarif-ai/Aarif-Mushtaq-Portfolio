/* Team grid filter. Each team is a <g data-kind="pair" data-models="0 0 3">.
   Model buttons can be combined: with two pressed, a team must contain both.
   The type buttons work like radio buttons: one is always pressed. */
(function () {
  var box = document.getElementById("teams");
  if (!box) return;

  var teams = box.querySelectorAll(".team");
  var modelButtons = box.querySelectorAll("[data-model]");
  var kindButtons = box.querySelectorAll("button[data-kind]");
  var count = box.querySelector(".teams-count");
  var kind = "all";

  function pressed(button) { return button.getAttribute("aria-pressed") === "true"; }

  function update() {
    var wanted = Array.prototype.filter.call(modelButtons, pressed).map(function (button) {
      return button.dataset.model;
    });
    var shown = 0;
    teams.forEach(function (team) {
      var models = team.dataset.models.split(" ");
      var match = (kind === "all" || team.dataset.kind === kind) &&
        wanted.every(function (model) { return models.indexOf(model) !== -1; });
      team.classList.toggle("is-off", !match);
      if (match) shown++;
    });
    count.textContent = box.dataset.count.replace("{n}", shown);
  }

  modelButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      button.setAttribute("aria-pressed", String(!pressed(button)));
      update();
    });
  });

  kindButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      kind = button.dataset.kind;
      kindButtons.forEach(function (other) {
        other.setAttribute("aria-pressed", String(other === button));
      });
      update();
    });
  });

  box.querySelector(".teams-controls").hidden = false;
})();
