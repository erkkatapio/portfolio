"use strict";

const filters = document.querySelector(".filters");
const archiveReturn = document.querySelector(".archive-return");
const traceControls = document.querySelector(".trace-controls");
const filterParam = "aihe";

function scopedUrl(href, group, hash) {
  const url = new URL(href);
  if (group && group !== "kaikki") url.searchParams.set(filterParam, group);
  else url.searchParams.delete(filterParam);
  if (hash) url.hash = hash;
  return url.href;
}

function readGroup() {
  const group = new URL(location.href).searchParams.get(filterParam);
  return group && /^[a-z]+$/.test(group) ? group : "";
}

if (filters) {
  const entries = [...document.querySelectorAll(".project-index li")];
  const buttons = [...filters.querySelectorAll("button")];
  const results = document.querySelector("#result-count");

  function followLegacyLink() {
    if (location.hash === "#tyotapa") {
      const exercise = document.querySelector("#tyotapa");
      location.replace(exercise.href);
      return;
    }
    const project = entries.find((entry) => location.hash === "#tyo-" + entry.dataset.projectId);
    if (project) location.replace(project.querySelector("a").href);
  }

  function applyGroup(group) {
    const active = buttons.find((button) => button.dataset.filter === group) ?? buttons[0];
    const selected = active.dataset.filter;
    let visible = 0;
    for (const entry of entries) {
      entry.hidden = selected !== "kaikki" && !entry.dataset.groups.split(" ").includes(selected);
      const link = entry.querySelector("a");
      link.href = scopedUrl(link.href, selected);
      if (!entry.hidden) visible += 1;
    }
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button === active));
    }
    results.textContent = visible === 1 ? "1 työnäyte" : visible + " työnäytettä";
  }

  filters.hidden = false;
  document.querySelector(".demo-link").hidden = false;
  results.hidden = false;
  applyGroup(readGroup());
  filters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    const group = button.dataset.filter;
    history.replaceState(null, "", scopedUrl(location.href, group, "#tyoarkisto"));
    applyGroup(group);
  });
  window.addEventListener("hashchange", followLegacyLink);
  followLegacyLink();
}

if (archiveReturn) {
  const group = readGroup();
  if (group) {
    archiveReturn.href = scopedUrl(archiveReturn.href, group);
    for (const link of document.querySelectorAll("[data-case-link]")) {
      link.href = scopedUrl(link.href, group);
    }
  }
}

if (traceControls) {
  const scenarios = {
    same: {
      width: "1 200 mm leveä",
      decision: "Ehdotus laskentaan",
      detail: "Leveydet täsmäävät. 1,20 m × 1,50 m = 1,80 m². Lähteet ja kaava säilyvät arvon mukana."
    },
    different: {
      width: "1 300 mm leveä",
      decision: "Odottaa ihmisen tarkistusta",
      detail: "Taulukon leveys on 1 300 mm, piirroksen 1 200 mm. Arvo jää pois laskennasta, kunnes oikea mitta on selvitetty."
    }
  };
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
}
