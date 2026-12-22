// Reads every Markdown file in this folder (except files starting with "_") at build time.
// Each file starts with a small header between --- lines (title, date, author, summary, tags, cover).
import { marked } from "marked";

const files = require.context("./", false, /^\.\/[^_][^/]*\.md$/);

function parse(name, text) {
  const m = text.match(/^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/);
  const meta = {};
  if (m) {
    m[1].split("\n").forEach((line) => {
      const i = line.indexOf(":");
      if (i > 0) meta[line.slice(0, i).trim().toLowerCase()] = line.slice(i + 1).trim();
    });
  }
  const body = m ? m[2] : text;
  const slug = name.replace(/^\.\//, "").replace(/\.md$/, "").replace(/^\d{4}-\d{2}-\d{2}-/, "");
  const words = body.split(/\s+/).filter(Boolean).length;
  return {
    slug,
    title: meta.title || slug,
    date: meta.date || "",
    author: meta.author || "Rocket Stock Picks",
    summary: meta.summary || "",
    cover: meta.cover || "",
    tags: (meta.tags || "").split(",").map((t) => t.trim()).filter(Boolean),
    minutes: Math.max(1, Math.round(words / 200)),
    html: marked.parse(body),
  };
}

export const POSTS = files.keys().map((k) => parse(k, files(k))).filter((p) => p.date)
  .sort((a, b) => (a.date < b.date ? 1 : -1));

export function findPost(slug) { return POSTS.find((p) => p.slug === slug); }

export function niceDate(d) {
  const t = new Date(d + "T00:00:00");
  return isNaN(t) ? d : t.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
