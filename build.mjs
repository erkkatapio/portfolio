import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { evidence, trace } from "./case-evidence.mjs";
import { projects } from "./projects.mjs";

const source = new URL("./", import.meta.url);
const dist = new URL("./dist/", source);
const siteUrl = "https://erkka-kulmala-portfolio.quick-gnat-2939.chatgpt.site/";
const casePath = (id) => "tyo/" + id + "/";
const projectById = new Map(projects.map((project) => [project.id, project]));

const featured = [
  ["reittivaraus", "Tuotannossa omassa asiakastyössä", "Asiakas näkee hinnan ja valitsee käyntiajan. Kalenteri suosittelee päivän ajoihin sopivia aikoja."],
  ["oncefetched", "Julkinen demo", "Ajokuitin voi verrata OpenAI:n tallentamaan ajoon avaamatta aineistoa."],
  ["humak", "Humakin julkaisema työnäyte", "Rakensin työpajapohjat, joita käytettiin muun muassa 12 henkilökunnan työpajassa."]
];

const related = {
  reittivaraus: [["wayless", "WayLessin työnäyte ja demo"]],
  wayless: [["reittivaraus", "Katso reittiä hyödyntävä ajanvaraus tuotannossa"]],
  oncefetched: [["energiatodistusautomaatio", "Katso, miten laskennan luku sidotaan lähteeseen"]],
  energiatodistusautomaatio: [["oncefetched", "Katso, miten tekoälyajon kuitti varmennetaan"]]
};

const demoProjects = new Set(["energiatodistusautomaatio", "wayless", "sahkoennusteet", "oncefetched", "kyvyrek"]);

const resultHeadings = {
  reittivaraus: "Mitä tarkistettiin",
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
  return `<article class="feature-card${primary ? " feature-card--lead" : ""}">
    <p class="label">${escape(status)}</p>
    <h3><a href="${casePath(id)}">${escape(title)}</a></h3>
    <p>${escape(description)}</p>
  </article>`;
}

function projectEntry({ id, title, summary, context, groups }) {
  const filterGroups = demoProjects.has(id) ? [...groups, "demot"] : groups;
  return `<li data-project-id="${id}" data-groups="${escape(filterGroups.join(" "))}">
    <a href="${casePath(id)}" aria-labelledby="title-${id}" aria-describedby="context-${id}">
      <span class="project-title" id="title-${id}">${escape(title)}</span>
      <span>${escape(summary)}</span>
      <span class="project-context" id="context-${id}">${escape(context)}</span>
    </a>
  </li>`;
}

function caseEvidence(id, links) {
  if (id === "energiatodistusautomaatio") return trace;
  const panel = evidence[id];
  if (!panel) return "";
  return `<section class="case-evidence ${panel.className}" aria-labelledby="case-evidence-title">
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
  "assets/taitos-pieni.webp", "assets/lahdeketju.webp"
];

if (projectById.size !== projects.length || projects.some(({ id }) => !/^[a-z0-9-]+$/.test(id))) {
  throw new Error("Project IDs must be unique URL slugs.");
}

const [homeTemplate, caseTemplate] = await Promise.all(
  ["index.html", "templates/case.html"].map((file) => readFile(new URL(file, source), "utf8"))
);

await mkdir(new URL("assets/", dist), { recursive: true });
await Promise.all(assets.map((file) => copyFile(new URL(file, source), new URL(file, dist))));

await writeFile(new URL("index.html", dist), render(homeTemplate, {
  "site-url": siteUrl,
  featured: featured.map(featuredCard).join("\n"),
  "project-index": projects.map(projectEntry).join("\n")
}));

await Promise.all(projects.map(async ({ id, title, summary, context, result, role, problem, links }) => {
  const folder = new URL(casePath(id), dist);
  await mkdir(folder, { recursive: true });
  const panel = evidence[id];
  const external = caseLinks(links);
  const proofLinks = panel?.sourceCase ? caseLinks(projectById.get(panel.sourceCase).links) : external;
  await writeFile(new URL("index.html", folder), render(caseTemplate, {
    "site-url": siteUrl,
    canonical: siteUrl + casePath(id),
    title: escape(title),
    summary: escape(summary),
    context: escape(context),
    result: escape(result),
    role: escape(role),
    problem: escape(problem),
    "case-links": panel && !panel.sourceCase ? "" : external,
    "case-evidence": caseEvidence(id, proofLinks),
    "result-heading": escape(resultHeadings[id] ?? "Mitä saatiin aikaan"),
    related: relatedCases(id)
  }));
}));

const sitemap = [siteUrl, ...projects.map(({ id }) => siteUrl + casePath(id))]
  .map((url) => `  <url><loc>${url}</loc></url>`).join("\n");
await writeFile(new URL("sitemap.xml", dist), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap}
</urlset>
`);
