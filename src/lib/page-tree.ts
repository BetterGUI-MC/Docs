import { selectTreeRoot } from "@fumapress/core/page-tree";
import type * as PageTree from "fumadocs-core/page-tree";

function containsPage(node: PageTree.Node, url: string): boolean {
  if (node.type === "page") return node.url === url;
  if (node.type === "folder") {
    if (node.index?.url === url) return true;
    return node.children.some((child) => containsPage(child, url));
  }
  return false;
}

function expandFolder(node: PageTree.Node): PageTree.Node {
  if (node.type !== "folder") return node;
  return { ...node, defaultOpen: true, children: node.children.map(expandFolder) };
}

/** The main wiki page tree, without the root folder switcher. */
export function getWikiTree(tree: PageTree.Root): PageTree.Root {
  return selectTreeRoot(tree, "(wiki)");
}

/** The addon page tree, with the subtree of the current addon expanded. */
export function getAddonTree(tree: PageTree.Root, url: string): PageTree.Root {
  const scoped = selectTreeRoot(tree, "addon");
  const active = scoped.children.find((node) => containsPage(node, url));
  if (!active || active.type !== "folder") return scoped;

  return {
    ...scoped,
    children: scoped.children.map((node) => (node === active ? expandFolder(node) : node)),
  };
}
