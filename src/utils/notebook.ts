import { getCollection } from "astro:content";

export const getPosts = async () =>
  (await getCollection("notebook")).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );

export const tagSlug = (tag: string) =>
  tag.replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "");

export const tagUrl = (tag: string) => `/notebook/tags/${tagSlug(tag)}`;

export const getTags = async () => {
  const posts = await getPosts();
  const tags = [...new Set(posts.flatMap((post) => post.data.tags))].sort();

  // Tags like "c++" and "c#" would share a URL, so fail the build instead of dropping one.
  const bySlug = new Map<string, string>();
  for (const tag of tags) {
    const slug = tagSlug(tag);
    if (!slug)
      throw new Error(`Tag "${tag}" needs at least one letter or number.`);
    const other = bySlug.get(slug);
    if (other)
      throw new Error(
        `Tags "${other}" and "${tag}" have the same URL. Rename one.`,
      );
    bySlug.set(slug, tag);
  }

  return tags;
};
