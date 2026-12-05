"use strict";

const filters = document.querySelector(".filters");
const archiveReturn = document.querySelector(".archive-return");
const caseIds = document.body.dataset.caseIds?.split(" ");
const filterParam = "aihe";
const groups = ["kaikki", "demot", "automaatio", "palvelut", "tutkimus", "opetus"];

function readGroup() {
  const group = new URL(location.href).searchParams.get(filterParam);
  return groups.includes(group) ? group : "";
}

function scopedUrl(href, group, keepAll = false) {
  const url = new URL(href, location.href);
  if (group && (group !== "kaikki" || keepAll)) url.searchParams.set(filterParam, group);
  else url.searchParams.delete(filterParam);
  return url.href;
}

if (caseIds) {
  function followLegacyLink() {
    const { hash } = location;
    if (hash === "#tyoarkisto") {
      location.replace(scopedUrl("tyot/", readGroup()));
      return;
    }
    if (hash === "#tyotapa") {
      location.replace("tyo/energiatodistusautomaatio/#tyotapa");
      return;
    }
    const id = hash.slice("#tyo-".length);
    if (hash.startsWith("#tyo-") && caseIds.includes(id)) location.replace("tyo/" + id + "/");
  }

  window.addEventListener("hashchange", followLegacyLink);
  followLegacyLink();
}

if (filters) {
  const entries = [...document.querySelectorAll(".project-index li")];
  const buttons = [...filters.querySelectorAll("button")];
  const results = document.querySelector("#result-count");

  function applyGroup(selected) {
    let visible = 0;
    for (const entry of entries) {
      entry.hidden = selected !== "kaikki" && !entry.dataset.groups.split(" ").includes(selected);
      const link = entry.querySelector("a");
      link.href = scopedUrl(link.href, selected, true);
      if (!entry.hidden) visible += 1;
    }
    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.filter === selected));
    }
    results.textContent = visible === 1 ? "1 työnäyte" : visible + " työnäytettä";
  }

  filters.hidden = false;
  results.hidden = false;
  applyGroup(readGroup() || "kaikki");
  filters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    const group = button.dataset.filter;
    history.replaceState(null, "", scopedUrl(location.href, group));
    applyGroup(group);
  });
}

if (archiveReturn) {
  const group = readGroup();
  if (group) {
    archiveReturn.href = scopedUrl("../../tyot/", group);
    archiveReturn.textContent = "Takaisin listaan";
    for (const link of document.querySelectorAll("[data-case-link]")) {
      link.href = scopedUrl(link.href, group, true);
    }
  }
}
