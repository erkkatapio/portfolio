import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { evidence } from "./case-evidence.mjs";
import { projects } from "./projects.mjs";

const source = new URL("./", import.meta.url);
const dist = new URL("./dist/", source);
const siteUrl = "https://erkka-kulmala-portfolio.quick-gnat-2939.chatgpt.site/";
const casePath = (id) => "tyo/" + id + "/";
const projectById = new Map(projects.map((project) => [project.id, project]));

const featured = [
  ["reittivaraus", "Tuotannossa", "Muutamalla kohdetiedolla näkee hinnan ja vapaat ajat. Käynnin voi varata samalla sivulla."],
  ["wayless", "Kenttähavainnot ja testattu demo", "Olin kuljettajien mukana. Ensimmäiseksi ratkaisuksi nousivat verkkovaraus ja yhteinen kalenteri."],
  ["sahkoennusteet", "Julkinen toteumavertailu", "Eri mallit huomiselle, viikolle ja kuukausille. Ennusteiden onnistuminen näkyy julkisessa vertailussa."]
];

const related = {
  reittivaraus: [["wayless", "WayLessin kenttähavainnot"], ["energiatodistusautomaatio", "Energiatodistuksen lähteet ja laskenta"]],
  wayless: [["reittivaraus", "Ajanvaraus tuotannossa omassa energiapalvelussani"]],
  sahkoennusteet: [["oncefetched", "Tekoälyajon varmennus OnceFetchedissä"]],
  oncefetched: [["energiatodistusautomaatio", "Energiatodistuksen lähteet ja laskenta"]],
  energiatodistusautomaatio: [["reittivaraus", "Energiatodistuksen tilaus ja ajanvaraus"]]
};

const tryableProjects = new Set(["reittivaraus", "sahkoennusteet", "oncefetched", "kyvyrek"]);
const archiveOrder = new Map([
  "reittivaraus", "wayless", "sahkoennusteet", "oncefetched", "energiatodistusautomaatio", "humak", "kyvyrek", "vuorova"
].map((id, index) => [id, index]));
const archiveRank = ({ id }) => archiveOrder.get(id) ?? archiveOrder.size;
const archiveProjects = [...projects].sort((a, b) => archiveRank(a) - archiveRank(b));

const resultHeadings = {
  reittivaraus: "Mitä julkaistiin",
  wayless: "Mitä valitsimme tehtäväksi ensin",
  sahkoennusteet: "Mitä vertailussa havaittiin",
  puhepalvelu: "Mitä julkaisukoe osoitti",
  oncefetched: "Mitä tilauskokeessa tarkistettiin",

  vuorova: "Mitä pilvitestissä saatiin aikaan",
  kyvyrek: "Mitä suojatussa kokeessa testattiin",
  asiakirjakone: "Mitä prototyyppi tekee"
};

const escape = (text) => text.replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);

function render(template, values) {
  return template.replace(/{{([a-z-]+)}}/g, (_, key) => {
    if (!Object.hasOwn(values, key)) throw new Error("Missing template value: " + key);
    return values[key];
  }).replace(/[ \t]+$/gm, "");
}

function featuredCard([id, status, description], index) {
  const { title } = projectById.get(id);
  const primary = index === 0;
  const steps = primary ? `<ol class="feature-path" role="list" aria-label="Tilauspolku"><li>Kohdetiedot</li><li>Hinta ja vapaat ajat</li><li>Yhteystiedot ja tilaus</li></ol>` : "";
  return `<article class="feature-card${primary ? " feature-card--lead" : ""}">
    <p class="label">${escape(status)}</p>
    <h3><a href="${casePath(id)}">${escape(title)}</a></h3>
    <p>${escape(description)}</p>
    ${steps}
  </article>`;
}

function projectEntry({ id, title, summary, context, groups }) {
  const filterGroups = tryableProjects.has(id) ? [...groups, "demot"] : groups;
  return `<li data-project-id="${id}" data-groups="${escape(filterGroups.join(" "))}">
    <a href="../${casePath(id)}?aihe=kaikki" aria-labelledby="title-${id}" aria-describedby="summary-${id} context-${id}">
      <span class="project-title" id="title-${id}">${escape(title)}</span>
      <span id="summary-${id}">${escape(summary)}</span>
      <span class="project-context" id="context-${id}">${escape(context)}</span>
    </a>
  </li>`;
}

function caseEvidence(panel, links) {
  if (!panel) return "";
  return `<section class="case-evidence ${panel.className}" id="${panel.anchor ?? "naytto"}" aria-labelledby="case-evidence-title">
    <h2 id="case-evidence-title">${escape(panel.title)}</h2>
    ${panel.content}
    ${links}
  </section>`;
}

function caseLinks(links = []) {
  if (!links.length) return "";
  const anchors = links.map(([label, url]) => `<a class="text-link" href="${escape(url)}">${escape(label)}</a>`);
  return `<div class="case-links">${anchors.join("\n")}</div>`;
}

function relatedCases(id) {
  if (!related[id]) return "";
  const links = related[id].map(([target, label]) => `<a class="text-link" href="../../${casePath(target)}" data-case-link>${escape(label)}</a>`);
  return `<aside class="related-cases" aria-label="Samasta aiheesta">${links.join("\n")}</aside>`;
}

const assets = [
  "portfolio.css", "portfolio.js", "erkka.webp", "favicon.png",
  "assets/instrument-serif.woff2", "assets/instrument-serif-italic.woff2",
  "assets/OFL-Instrument-Serif.txt", "assets/taitos.webp",
  "assets/taitos-pieni.webp", "assets/energiaselvitys-esimerkki.pdf", "assets/energiaselvitys-tarkistus.pdf"
];

if (projectById.size !== projects.length || projects.some(({ id }) => !/^[a-z0-9-]+$/.test(id))) {
  throw new Error("Project IDs must be unique URL slugs.");
}

const [homeTemplate, caseTemplate, archiveTemplate] = await Promise.all(
  ["index.html", "templates/case.html", "templates/archive.html"].map((file) => readFile(new URL(file, source), "utf8"))
);

await mkdir(new URL("assets/", dist), { recursive: true });
await Promise.all(assets.map((file) => copyFile(new URL(file, source), new URL(file, dist))));

const archiveFolder = new URL("tyot/", dist);
await mkdir(archiveFolder, { recursive: true });
await writeFile(new URL("index.html", dist), render(homeTemplate, {
  "site-url": siteUrl,
  featured: featured.map(featuredCard).join("\n"),
  "case-ids": projects.map(({ id }) => id).join(" ")
}));
await writeFile(new URL("index.html", archiveFolder), render(archiveTemplate, {
  "site-url": siteUrl,
  "project-index": archiveProjects.map(projectEntry).join("\n")
}));

await Promise.all(projects.map(async ({ id, title, summary, context, result, role, problem, links }) => {
  const folder = new URL(casePath(id), dist);
  await mkdir(folder, { recursive: true });
  const panel = evidence[id];
  const external = caseLinks(links);
  await writeFile(new URL("index.html", folder), render(caseTemplate, {
    "site-url": siteUrl,
    canonical: siteUrl + casePath(id),
    title: escape(title),
    summary: escape(summary),
    context: escape(context),
    result: escape(result),
    role: escape(role),
    problem: escape(problem),
    "case-links": panel ? "" : external,
    "case-evidence": caseEvidence(panel, panel?.linkAtTop ? "" : external),
    "case-jump": panel?.jump ? `<div class="case-actions"><a class="text-link" href="#${panel.anchor ?? "naytto"}">${escape(panel.jump)}</a>${panel.linkAtTop ? external : ""}</div>` : "",
    "result-heading": escape(resultHeadings[id] ?? "Mitä saatiin aikaan"),
    related: relatedCases(id)
  }));
}));

const sitemap = [siteUrl, siteUrl + "tyot/", ...projects.map(({ id }) => siteUrl + casePath(id))]
  .map((url) => `  <url><loc>${url}</loc></url>`).join("\n");
await writeFile(new URL("sitemap.xml", dist), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap}
</urlset>
`);
