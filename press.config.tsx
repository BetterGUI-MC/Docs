import { getCollection } from "astro:content";
import { toFumadocsSource } from "@fumadocs/astro/source";
import { createPress } from "@fumapress/astro/config";
import { getAddonTree, getWikiTree } from "./src/lib/page-tree";
import { findAddonFolder, isAddonIndex, listAddons } from "./src/lib/addons";
import { i18n } from "./src/lib/i18n";
import AddonPage from "./src/layouts/AddonPage.astro";

export const app = createPress(
  { docs: toFumadocsSource(await getCollection("docs"), await getCollection("meta")) },
  { i18n },
).plugins();

const wiki = [
  {
    path: "/basic/installation",
    text: "Basic",
    description: "Install BetterGUI and create your first menu.",
  },
  {
    path: "/menu",
    text: "Menu",
    description: "Menu types and menu settings.",
  },
  {
    path: "/button",
    text: "Button",
    description: "Button types and slot configuration.",
  },
  {
    path: "/action",
    text: "Action",
    description: "Actions to run when a button is clicked.",
  },
  {
    path: "/requirement",
    text: "Requirement",
    description: "Conditions that control when menus and buttons open.",
  },
  {
    path: "/modifier",
    text: "Item Modifier",
    description: "Change the material, name, lore, and NBT of items.",
  },
  {
    path: "/argument",
    text: "Argument Processor",
    description: "Handle arguments passed to menu commands.",
  },
  {
    path: "/misc/variable",
    text: "Miscellaneous",
    description: "Variables, colors, and click types.",
  },
];

export default app.config({
  site: {
    name: "BetterGUI",
    git: {
      user: "BetterGUI-MC",
      repo: "Docs",
      branch: "main",
    },
  },
  head: [
    {
      tag: "link",
      attrs: {
        rel: "icon",
        href: "https://raw.githubusercontent.com/BetterGUI-MC/.github/main/images/logo.svg",
      },
    },
  ],
  ui: {
    translations: i18n.translations(),
    renderPage(props) {
      if (props.page.path.includes("addon/")) {
        const tree = getAddonTree(props.layoutProps.tree, props.page.url);
        const addonPage = props.page.data["addon-page"];
        const addonIndex = isAddonIndex(props.page.path);

        if (!addonPage && !addonIndex) return props.renderDefault({ layoutProps: { tree } });

        return (
          <AddonPage
            {...props}
            layoutProps={{ ...props.layoutProps, tree }}
            addon={
              addonPage
                ? {
                    source: props.page.data.source,
                    download: props.page.data.download,
                    entry: props.page.data["addon-list-entry"],
                  }
                : undefined
            }
          />
        );
      }

      return props.renderDefault({ layoutProps: { tree: getWikiTree(props.layoutProps.tree) } });
    },
    async layoutProps({ lang }) {
      const loader = await this.getLoader();
      const addons = listAddons(findAddonFolder(loader.getPageTree(lang))?.children ?? []);

      return {
        tabs: false,
        nav: {
          title: (
            <span className="flex items-center gap-2">
              <img
                src="https://raw.githubusercontent.com/BetterGUI-MC/.github/main/images/logo.svg"
                alt=""
                className="size-6"
              />
              BetterGUI
            </span>
          ),
        },
        links: [
          { url: this.localizePath(lang, "/"), text: "Home" },
          {
            type: "menu",
            text: "Wiki",
            on: "nav",
            active: "nested-url",
            items: wiki.map((item) => ({
              url: this.localizePath(lang, item.path),
              text: item.text,
              description: item.description,
            })),
          },
          {
            type: "menu",
            text: "Addons",
            on: "nav",
            active: "nested-url",
            url: this.localizePath(lang, "/addon"),
            items: [
              { url: this.localizePath(lang, "/addon"), text: "All Addons" },
              ...addons.map((item) => ({
                url: this.localizePath(lang, item.url),
                text: item.title,
                description: item.description,
              })),
            ],
          },
          {
            text: "Addons",
            on: "menu",
            active: "nested-url",
            url: this.localizePath(lang, "/addon"),
          },
        ],
      };
    },
  },
});
