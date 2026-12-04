import defaultMdxComponents from "fumadocs-ui/mdx";
import { Accordion, Accordions } from "fumadocs-ui/components/accordion";
import type { MDXComponents } from "mdx/types";

export default {
  ...defaultMdxComponents,
  Accordion,
  Accordions,
} satisfies MDXComponents;
