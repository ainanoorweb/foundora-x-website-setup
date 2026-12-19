import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { readingTime } from "./utils";

const ROOT = path.join(process.cwd(), "content");
const isProd = process.env.NODE_ENV === "production";

export type PostMeta = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  published: boolean;
  cover: string | null;
  readingTime: number;
};

function readDir(dir: string) {
  const full = path.join(ROOT, dir);
  if (!fs.existsSync(full)) return [];
  return fs.readdirSync(full).filter((f) => f.endsWith(".mdx"));
}

export function getPosts(): (PostMeta & { content: string })[] {
  return readDir("posts")
    .map((file) => {
      const raw = fs.readFileSync(path.join(ROOT, "posts", file), "utf8");
      const { data, content } = matter(raw);
      return {
        slug: file.replace(/\.mdx$/, ""),
        title: String(data.title ?? "Untitled"),
        excerpt: String(data.excerpt ?? ""),
        category: String(data.category ?? "General"),
        date: String(data.date ?? ""),
        published: data.published === true,
        cover: data.cover ?? null,
        readingTime: readingTime(content),
        content,
      };
    })
    .filter((p) => p.published || !isProd)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string) {
  return getPosts().find((p) => p.slug === slug);
}

export function getMdx(dir: "case-studies" | "legal", slug: string) {
  const file = path.join(ROOT, dir, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  return { data: data as Record<string, string | null>, content };
}

export function headings(content: string) {
  return content
    .split("\n")
    .filter((l) => /^##\s/.test(l))
    .map((l) => {
      const text = l.replace(/^##\s+/, "").trim();
      return { text, id: text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") };
    });
}
