// Site search index for /search: every page (src/data/searchPages.json — title =
// the page's H1, description = its meta description, taken from the live site)
// plus every published blog post. Built statically; /search filters it in the
// browser.
import type { APIRoute } from "astro";
import pages from "../data/searchPages.json";
import { getAllPosts, postHref } from "../lib/data/blog";

export const GET: APIRoute = async () => {
  const posts = (await getAllPosts()).map((p) => ({
    url: postHref(p),
    title: p.data.name,
    description: p.data.postSummary || p.data.metaDescription || "",
  }));
  return new Response(JSON.stringify([...pages, ...posts]), { headers: { "Content-Type": "application/json" } });
};
