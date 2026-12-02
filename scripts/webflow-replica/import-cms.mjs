// Import the live Webflow CMS (Ridgeline replica) into the content collections.
//
//   node scripts/webflow-replica/import-cms.mjs <people.json> <blogs.json>
//
// people.json: { doctors: [...], staff: [...], blogCategories: [...] } — the
// PUBLISHED items of the Doctors / Staff Members / Categories collections
// (Webflow site 624477f60bfab8b04228c12d), field names already mapped.
// blogs.json: the published items of the Blogs collection exactly as the Webflow
// Data API returns them ({ id, fieldData: { name, slug, date, post-body, … } }).
//
// Images are downloaded into src/assets/<collection>/; rich text is kept
// verbatim except that tel: links to the practice dial site.ts's tracking number
// (the live posts mix four spellings of it).
import fs from "node:fs";
import path from "node:path";

const [, , peopleFile, blogsFile] = process.argv;
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, "$1")), "../..");
const people = JSON.parse(fs.readFileSync(peopleFile, "utf8"));
const blogs = JSON.parse(fs.readFileSync(blogsFile, "utf8"));
const TEL = "tel:+17608586121";

const q = (s) => JSON.stringify(s ?? "");
async function download(url, dir, base) {
  const ext = (decodeURIComponent(url).match(/\.(jpe?g|png|webp|avif|gif|svg)$/i)?.[1] || "jpg").toLowerCase();
  const file = `${base}.${ext}`;
  const dest = path.join(root, "src/assets", dir, file);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  if (!fs.existsSync(dest)) {
    const r = await fetch(url);
    if (!r.ok) throw new Error(`${r.status} ${url}`);
    fs.writeFileSync(dest, Buffer.from(await r.arrayBuffer()));
  }
  return `../../assets/${dir}/${file}`;
}
const fixTel = (html) => (html || "").replace(/href="tel:[^"]*"/g, (m) => (/(760)\D*(858)\D*6121|(760)\D*(507)\D*1500/.test(m.replace(/\s/g, "")) ? `href="${TEL}"` : m));
const clear = (dir) => {
  const d = path.join(root, "src/content", dir);
  fs.mkdirSync(d, { recursive: true });
  for (const f of fs.readdirSync(d)) fs.unlinkSync(path.join(d, f));
  return d;
};
const write = (dir, slug, front, body = "") => fs.writeFileSync(path.join(dir, `${slug}.md`), `---\n${front.filter(Boolean).join("\n")}\n---\n${body ? `\n${body}\n` : ""}`);

// Doctors (live Doctors collection; "show-on-menu" is the one the homepage shows)
{
  const dir = clear("doctors");
  for (const d of people.doctors) {
    const main = d.mainImage && (await download(d.mainImage, "doctors", d.slug));
    const second = d.secondaryImage && d.secondaryImage !== d.mainImage ? await download(d.secondaryImage, "doctors", `${d.slug}-2`) : main;
    write(dir, d.slug, [
      `name: ${q(d.name)}`,
      d.shortName && `shortName: ${q(d.shortName)}`,
      main && `mainImage: ${q(main)}`,
      second && `secondaryImage: ${q(second)}`,
      `bioShort: ${q(d.bioShort)}`,
      `bio: ${q(d.bio)}`,
      `showOnHome: ${!!d.showOnMenu}`,
      d.order != null && `order: ${d.order}`,
    ]);
  }
}
// Staff Members
{
  const dir = clear("staff");
  for (const s of people.staff) {
    const img = s.image && (await download(s.image, "staff", s.slug));
    write(dir, s.slug, [
      `name: ${q(s.name)}`,
      s.position && `position: ${q(s.position)}`,
      s.secondPosition && `secondPosition: ${q(s.secondPosition)}`,
      img && `image: ${q(img)}`,
      `bio: ${q(s.bio)}`,
      s.order != null && `order: ${s.order}`,
    ]);
  }
}
// Blog categories
const catSlug = {};
{
  const dir = clear("blog-categories");
  for (const c of people.blogCategories) { catSlug[c.id] = c.slug; write(dir, c.slug, [`name: ${q(c.name)}`]); }
}
// Blog posts (the live "date" field; 35 older posts have none → their creation date)
{
  const dir = clear("blog");
  let n = 0;
  for (const p of blogs) {
    const f = p.fieldData;
    // Webflow allows "--" in slugs; the blog file-name contract doesn't — the file
    // gets single hyphens and `webflowSlug` keeps the live URL (postHref/postSlug).
    const slug = f.slug.replace(/-{2,}/g, "-");
    const thumb = f["post-thumbnail-image"]?.url && (await download(f["post-thumbnail-image"].url, "blog", slug));
    const date = (f.date || p.createdOn).slice(0, 10);
    write(dir, slug, [
      `name: ${q(f.name)}`,
      `pubDate: ${date}`,
      f["title-tag"] && `titleTag: ${q(f["title-tag"])}`,
      f["meta-description"] && `metaDescription: ${q(f["meta-description"])}`,
      f["post-summary"] && `postSummary: ${q(f["post-summary"])}`,
      thumb && `postThumbnail: ${q(thumb)}`,
      f["post-thumbnail-image"]?.alt && `thumbnailAlt: ${q(f["post-thumbnail-image"].alt)}`,
      (f.category || []).length && `category: [${f.category.map((c) => q(catSlug[c])).join(", ")}]`,
      `createdOn: ${p.createdOn}`,
      slug !== f.slug && `webflowSlug: ${q(f.slug)}`,
      p.lastPublished && `publishedOn: ${p.lastPublished}`,
    ], fixTel(f["post-body"])); // body text verbatim (incl. the live posts' own phone spellings)
    n++;
  }
  console.log("posts", n);
}
console.log("doctors", people.doctors.length, "staff", people.staff.length);
