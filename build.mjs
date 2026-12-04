import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { projects } from "./projects.mjs";

const source = new URL("./", import.meta.url);
const dist = new URL("./dist/", source);
const siteUrl = "https://erkka-kulmala-portfolio.quick-gnat-2939.chatgpt.site/";
const casePath = (id) => "tyo/" + id + "/";
const projectById = new Map(projects.map((project) => [project.id, project]));

const featured = [
  ["energiatodistusautomaatio", "Käytössä omassa asiakastyössä", "Poimin laskennan lähtötietoja rakennuspiirustuksista niin, että arvon voi jäljittää lähteeseen ja kaavaan."],
  ["puhepalvelu", "Aittaja · julkaistu palvelu", "Suunnittelimme puheagentin, joka hakee vastaukset yrityksen tietopankista. Julkaisukokeessa puhelu vaihtoi kieltä soittajan vahvistuksesta."],
  ["humak", "Humak · julkaistu kuvaus", "Rakensin työtiloja ja työpajapohjia, joita käytettiin muun muassa 12 henkilökunnan työpajassa."]
];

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
  const illustration = primary
    ? '<img class="feature-image" src="assets/lahdeketju.webp" width="800" height="600" alt="" loading="lazy">' : "";
  return `<article class="feature-card${primary ? " feature-card--lead" : ""}">
    ${illustration}
    <p class="label">${escape(status)}</p>
    <h3>${escape(title)}</h3>
    <p>${escape(description)}</p>
    <a class="text-link" href="${casePath(id)}" aria-label="Lue työnäyte – ${escape(title)}">Lue työnäyte</a>
  </article>`;
}

function projectEntry({ id, title, summary, context, groups }) {
  return `<li data-project-id="${id}" data-groups="${escape(groups.join(" "))}">
    <a href="${casePath(id)}" aria-labelledby="title-${id}" aria-describedby="context-${id}">
      <span class="project-title" id="title-${id}">${escape(title)}</span>
      <span>${escape(summary)}</span>
      <span class="project-context" id="context-${id}">${escape(context)}</span>
    </a>
  </li>`;
}

const caseAsides = {
  energiatodistusautomaatio: `<aside class="case-aside">
    <h2>Kokeile tarkistusta</h2>
    <p>Vaihda ikkunataulukon mittaa ja katso, milloin esimerkin laskenta jää odottamaan ihmistä.</p>
    <a class="text-link" href="../../#tyotapa">Kokeile kahdella eri mitalla</a>
  </aside>`
};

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
  const externalLinks = (links ?? []).map(([label, url]) => `<a class="text-link" href="${escape(url)}">${escape(label)}</a>`);
  await writeFile(new URL("index.html", folder), render(caseTemplate, {
    "site-url": siteUrl,
    canonical: siteUrl + casePath(id),
    title: escape(title),
    summary: escape(summary),
    context: escape(context),
    result: escape(result),
    role: escape(role),
    problem: escape(problem),
    "case-links": externalLinks.length ? `<div class="case-links">${externalLinks.join("\n")}</div>` : "",
    "case-aside": caseAsides[id] ?? ""
  }));
}));

const sitemap = [siteUrl, ...projects.map(({ id }) => siteUrl + casePath(id))]
  .map((url) => `  <url><loc>${url}</loc></url>`).join("\n");
await writeFile(new URL("sitemap.xml", dist), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap}
</urlset>
`);
