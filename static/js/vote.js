/* Vote explainer: three agents, 48 questions, 12 mistakes each.

   Mistake number m (0–11) of agent a (0–2) is either
   - shared: question m, the same one for all three agents, or
   - its own: question 12 + 12 * a + m, which no other agent misses.
   The slider sets how many mistakes are shared. A question's team vote is
   wrong when at least two of the three agents miss it, which here happens
   only for shared mistakes. So the team gets 48 - shared right.

   Question q is drawn at column (q * 19) % 48. 19 and 48 have no common
   factor, so every question gets its own column and mistakes look scattered. */
(function () {
  var box = document.getElementById("vote");
  if (!box) return;

  var QUESTIONS = 48;
  var MISTAKES = 12;
  var rows = Array.prototype.map.call(box.querySelectorAll(".cells"), function (row) {
    return row.children;
  });
  var control = box.querySelector(".vote-control");
  var slider = box.querySelector("input");
  var number = box.querySelector(".vote-shared");
  var result = box.querySelector(".vote-result strong");
  var reason = box.querySelector(".vote-result span");

  /* The set of questions agent `agent` misses, as an array of true/false. */
  function missesOf(agent, shared) {
    var misses = new Array(QUESTIONS).fill(false);
    for (var m = 0; m < MISTAKES; m++) {
      misses[m < shared ? m : MISTAKES + MISTAKES * agent + m] = true;
    }
    return misses;
  }

  function show(shared) {
    var agents = [0, 1, 2].map(function (agent) { return missesOf(agent, shared); });
    var right = 0;

    for (var q = 0; q < QUESTIONS; q++) {
      var column = (q * 19) % QUESTIONS;
      var wrongVotes = 0;
      agents.forEach(function (misses, agent) {
        rows[agent][column].classList.toggle("wrong", misses[q]);
        if (misses[q]) wrongVotes++;
      });
      var teamWrong = wrongVotes >= 2;
      rows[3][column].classList.toggle("wrong", teamWrong);
      if (!teamWrong) right++;
    }

    number.textContent = shared;
    result.textContent = box.dataset.result.replace("{right}", right);
    reason.textContent = shared === 0 ? box.dataset.zero
      : shared === MISTAKES ? box.dataset.full : box.dataset.some;
  }

  slider.addEventListener("input", function () { show(Number(slider.value)); });
  control.hidden = false;
  show(Number(slider.value));
})();
