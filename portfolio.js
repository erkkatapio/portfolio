"use strict";

const workflows = {
  puhe: {
    project: "puhepalvelu",
    input: "Soittaja kertoo asiansa omin sanoin.",
    approach: "Puheagentti hakee vastauksen hyväksytystä tietopankista.",
    proof: "Selainpuhelu vaihtoi kieltä soittajan vahvistuksen jälkeen."
  },
  asiakirjat: {
    project: "energiatodistusautomaatio",
    input: "Laskennan tarvitsemat lähtötiedot ovat useassa rakennuspiirustuksessa.",
    approach: "Tekoälyn poimima arvo sidotaan piirustukseen, raakamittaan ja käytettyyn kaavaan.",
    proof: "Käytän ketjua asiakastyössä. Tarkistan laskennan ennen todistuksen laatimista."
  },
  tyovuorot: {
    project: "vuorova",
    input: "Viikon vuorotarve, henkilöstö ja poissaolot.",
    approach: "Optimointimalli laskee viikkolistan, jota voi korjata poissaolon tullessa.",
    proof: "Suurimmassa pilvitestissä täytettiin 250 vuoroa 80 kuvitteelliselle työntekijälle."
  }
};

const projectList = document.querySelector("#project-list");
const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
const workflowButtons = Array.from(document.querySelectorAll("[data-workflow]"));
const workflowCase = document.querySelector(".workflow-case");
const dialog = document.querySelector("#case-dialog");
const notes = document.querySelector("#case-notes");
const links = document.querySelector("#case-links");
let openTrigger = null;

function element(tag, content, className) {
  const node = document.createElement(tag);
  node.textContent = content;
  if (className) node.className = className;
  return node;
}

for (const project of projects) {
  const tile = element("article", "", "project");
  const title = element("h3", "");
  title.id = project.id;
  tile.setAttribute("aria-labelledby", title.id);

  const button = element("button", project.title, "project-title");
  button.type = "button";
  button.dataset.open = project.id;
  button.setAttribute("aria-haspopup", "dialog");
  title.append(button);
  tile.append(
    title,
    element("p", project.summary, "desc"),
    element("p", project.context, "project-context")
  );
  projectList.append(tile);
}

for (const filter of filterButtons) {
  filter.addEventListener("click", () => {
    const group = filter.dataset.filter;
    let visible = 0;
    for (const [index, tile] of Array.from(projectList.children).entries()) {
      const project = projects[index];
      tile.hidden = group !== "kaikki" && !project.groups.includes(group);
      if (!tile.hidden) visible += 1;
    }
    for (const button of filterButtons) {
      button.setAttribute("aria-pressed", String(button === filter));
    }
    document.querySelector("#result-count").textContent = visible + " työnäytettä näkyvissä";
  });
}

for (const button of workflowButtons) {
  button.addEventListener("click", () => {
    const workflow = workflows[button.dataset.workflow];
    for (const choice of workflowButtons) {
      choice.setAttribute("aria-pressed", String(choice === button));
    }
    document.querySelector("#workflow-input").textContent = workflow.input;
    document.querySelector("#workflow-approach").textContent = workflow.approach;
    document.querySelector("#workflow-proof").textContent = workflow.proof;
    workflowCase.dataset.open = workflow.project;
  });
}

function showProject(project) {
  document.querySelector("#case-title").textContent = project.title;
  document.querySelector("#case-context").textContent = project.context;
  document.querySelector("#case-intro").textContent = project.summary;

  const detail = [
    ["Lähtötilanne", project.problem],
    ["Oma osuuteni", project.role],
    ["Mikä toimii", project.result]
  ].map(([label, text]) => {
    const row = element("div", "");
    row.append(element("dt", label), element("dd", text));
    return row;
  });
  notes.replaceChildren(...detail);
  links.replaceChildren(...(project.links ?? []).map(([label, url]) => {
    const link = element("a", label);
    link.href = url;
    return link;
  }));

  if (!dialog.open) dialog.showModal();
  dialog.querySelector(".close-case").focus();
}

for (const button of document.querySelectorAll("[data-open]")) {
  button.addEventListener("click", () => {
    const project = projects.find(({ id }) => id === button.dataset.open);
    openTrigger = button;
    history.replaceState(null, "", "#tyo-" + project.id);
    showProject(project);
  });
}

function followProjectHash() {
  const project = projects.find(({ id }) => location.hash === "#tyo-" + id);
  if (project) showProject(project);
  else if (dialog.open) dialog.close();
}

dialog.addEventListener("close", () => {
  if (location.hash.startsWith("#tyo-")) {
    history.replaceState(null, "", "#tyonaytteet");
  }
  if (openTrigger) openTrigger.focus({ preventScroll: true });
  openTrigger = null;
});

window.addEventListener("hashchange", followProjectHash);
followProjectHash();
