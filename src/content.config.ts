import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { pageSchema } from "fumadocs-core/source/schema";
import { metaLoader, pageLoader } from "@fumadocs/astro/loaders";

export const collections = {
  docs: defineCollection({
    loader: pageLoader(),
    schema: pageSchema.extend({
      "addon-page": z.boolean().optional(),
      "addon-list-entry": z.string().optional(),
      source: z.string().optional(),
      download: z.string().optional(),
    }),
  }),
  meta: defineCollection({ loader: metaLoader() }),
};
