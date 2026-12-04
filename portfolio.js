"use strict";

const entries = [...document.querySelectorAll(".project-index li")];
function followLegacyLink() {
  const legacyCase = entries.find((project) => location.hash === "#tyo-" + project.dataset.projectId);
  if (legacyCase) location.replace(legacyCase.querySelector("a").href);
}
window.addEventListener("hashchange", followLegacyLink);
followLegacyLink();

const filters = document.querySelector(".filters");
const results = document.querySelector("#result-count");

filters.hidden = false;
filters.addEventListener("click", (event) => {
  const selected = event.target.closest("[data-filter]");
  if (!selected) return;

  const group = selected.dataset.filter;
  let visible = 0;
  for (const entry of entries) {
    entry.hidden = group !== "kaikki" && !entry.dataset.groups.split(" ").includes(group);
    if (!entry.hidden) visible += 1;
  }
  for (const button of filters.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button === selected));
  }
  results.textContent = visible === 1 ? "1 työnäyte näkyvissä" : visible + " työnäytettä näkyvissä";
});

const scenarios = {
  same: {
    width: "1 200 mm leveä",
    decision: "Ehdotus laskentaan",
    detail: "1,20 m × 1,50 m = 1,80 m². Lähteet ja kaava säilyvät arvon mukana."
  },
  different: {
    width: "1 300 mm leveä",
    decision: "Odottaa ihmisen tarkistusta",
    detail: "Lähteissä on eri leveys. Arvo jää pois laskennasta, kunnes oikea mitta on selvitetty."
  }
};
const traceControls = document.querySelector(".trace-controls");
traceControls.hidden = false;
traceControls.addEventListener("click", (event) => {
  const selected = event.target.closest("[data-scenario]");
  if (!selected || selected.getAttribute("aria-pressed") === "true") return;

  for (const button of traceControls.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button === selected));
  }
  const state = selected.dataset.scenario;
  const { width, decision, detail } = scenarios[state];
  document.querySelector("#trace-width").textContent = width;
  document.querySelector("#trace-decision").textContent = decision;
  document.querySelector("#trace-detail").textContent = detail;
  document.querySelector("#trace-result").classList.toggle("needs-review", state === "different");
});
