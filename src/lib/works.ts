import { getCollection, type CollectionEntry } from "astro:content";

export type Work = CollectionEntry<"works">;

export async function getWorks(): Promise<Work[]> {
  const works = await getCollection("works", ({ data }) => !data.draft);
  return works.sort((a, b) => {
    const ao = a.data.order ?? Number.POSITIVE_INFINITY;
    const bo = b.data.order ?? Number.POSITIVE_INFINITY;
    return ao - bo || a.data.title.localeCompare(b.data.title);
  });
}

export const workUrl = (work: Work) => `/works/${work.id}/`;
