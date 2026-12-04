import type * as PageTree from "fumadocs-core/page-tree";
import type { ReactNode } from "react";

export function isAddonIndex(path: string | undefined): boolean {
  return path?.endsWith("addon/index.mdx") ?? false;
}

export type AddonLink = {
  url: string;
  title: ReactNode;
  description?: ReactNode;
};

export function findAddonFolder(tree: PageTree.Root): PageTree.Folder | undefined {
  function find(nodes: PageTree.Node[]): PageTree.Folder | undefined {
    for (const node of nodes) {
      if (node.type !== "folder") continue;
      if (node.$ref?.folder === "addon") return node;
      const found = find(node.children);
      if (found) return found;
    }
  }

  return find(tree.children);
}

/** Top-level addon links, including folder overview pages. */
export function listAddons(nodes: PageTree.Node[], excludeUrl?: string): AddonLink[] {
  const addons: AddonLink[] = [];

  for (const node of nodes) {
    if (node.type === "page") {
      if (node.url !== excludeUrl) {
        addons.push({ url: node.url, title: node.name, description: node.description });
      }
    } else if (node.type === "folder") {
      const url = node.index?.url ?? node.children.find((child) => child.type === "page")?.url;
      if (url) {
        addons.push({
          url,
          title: node.name,
          description: node.index?.description ?? node.description,
        });
      }
    }
  }

  return addons;
}
