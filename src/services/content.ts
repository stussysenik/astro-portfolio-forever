import { Effect } from "effect";
import { getCollection } from "astro:content";

const stripExt = (id: string) => id.replace(/\.\w+$/, "");

export interface WorkEntry {
  slug: string; title: string; year: number; month?: number;
  category: string; links?: { label: string; url: string }[];
  tools?: string[]; featured?: string; body?: string;
}

export interface PostEntry {
  slug: string; title: string; publishedAt: string;
  excerpt: string; tags?: string[]; body?: string;
}

export const getWorks = Effect.tryPromise(() =>
  getCollection("works").then((entries) =>
    entries
      .map((e) => ({ slug: stripExt(e.id), ...e.data, body: e.body }) as unknown as WorkEntry)
      .sort((a, b) => b.year - a.year || (b.month || 0) - (a.month || 0))
  )
);

export const getPosts = Effect.tryPromise(() =>
  getCollection("posts").then((entries) =>
    entries
      .map((e) => ({ slug: stripExt(e.id), ...e.data, body: e.body }) as unknown as PostEntry)
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
  )
);

export const getWorkBySlug = (slug: string) =>
  Effect.tryPromise(() =>
    getCollection("works").then((entries) =>
      entries.find((e) => stripExt(e.id) === slug) ?? null
    )
  );

export const getPostBySlug = (slug: string) =>
  Effect.tryPromise(() =>
    getCollection("posts").then((entries) =>
      entries.find((e) => stripExt(e.id) === slug) ?? null
    )
  );

export const pipeContent = <T>(
  effect: Effect.Effect<T, Error, never>
): Promise<T> => Effect.runPromise(effect);
