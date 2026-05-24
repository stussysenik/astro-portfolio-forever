import { defineCollection, z } from "astro:content";

export const collections = {
  works: defineCollection({ type: "content" }),
  posts: defineCollection({
    type: "content",
    schema: z.object({
      title: z.string(),
      publishedAt: z.string(),
      excerpt: z.string(),
      tags: z.array(z.string()).optional(),
    }),
  }),
};
