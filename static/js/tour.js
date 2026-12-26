/* CampusHub tour: turns the list of stages into tabs, following the ARIA
   tabs pattern. Arrow keys, Home and End move between stages. Without this
   script every stage and screenshot is simply shown. */
(function () {
  var tour = document.getElementById("tour");
  if (!tour) return;

  var tabs = Array.prototype.map.call(tour.querySelectorAll(".tour-tab"), function (box, index) {
    var button = document.createElement("button");   // a real button: focus and Enter work
    button.type = "button";
    button.className = box.className;
    button.id = "tour-tab-" + (index + 1);
    button.setAttribute("role", "tab");
    button.setAttribute("aria-controls", box.dataset.panel);
    while (box.firstChild) button.appendChild(box.firstChild);
    box.parentNode.setAttribute("role", "presentation");
    box.parentNode.replaceChild(button, box);
    return button;
  });
  var panels = tabs.map(function (tab) {
    var panel = document.getElementById(tab.getAttribute("aria-controls"));
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", tab.id);
    return panel;
  });

  function select(index, focus) {
    tabs.forEach(function (tab, i) {
      tab.setAttribute("aria-selected", String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
    if (focus) tabs[index].focus();
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { select(i, false); });
    tab.addEventListener("keydown", function (event) {
      var last = tabs.length - 1;
      var next = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: last }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      select(next < 0 ? last : next > last ? 0 : next, true);
    });
  });

  tour.querySelector(".tour-tabs").setAttribute("role", "tablist");
  tour.classList.add("is-tabs");
  select(0, false);
})();
