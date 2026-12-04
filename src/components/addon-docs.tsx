import { useEffect, useState, type ReactNode } from "react";
import { createIsland } from "@fumapress/astro/client";
import type { PageData, SharedLayoutProps } from "@fumapress/astro/config";
import type * as PageTree from "fumadocs-core/page-tree";
import type { TOCItemType } from "fumadocs-core/toc";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { DocsBody, DocsPage, PageLastUpdate } from "fumadocs-ui/layouts/docs/page";
import { isAddonIndex, listAddons, type AddonLink } from "../lib/addons";
import { loadAddonDownloads } from "../lib/addon-downloads";

type PlacedSlot = { element: ReactNode; region?: string };

function AddonList({ items, base }: { items: AddonLink[]; base: string }) {
  return (
    <section className="mt-4">
      <h2 className="text-lg font-semibold">All Addons</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <a
            key={item.url}
            href={base + item.url}
            className="rounded-xl border bg-fd-card p-4 no-underline transition-colors hover:bg-fd-accent/50"
          >
            <div className="font-medium text-fd-card-foreground">{item.title}</div>
            {item.description && (
              <p className="mt-1 text-sm text-fd-muted-foreground">{item.description}</p>
            )}
          </a>
        ))}
      </div>
    </section>
  );
}

type Props = {
  layoutProps: SharedLayoutProps & { tree: PageTree.Root };
  pageData: PageData;
  addon?: { source?: string; download?: string; entry?: string };
  base: string;
  toc: TOCItemType[];
  slots: Record<string, PlacedSlot | undefined>;
  children?: ReactNode;
};

export const AddonDocs = createIsland(
  ({ layoutProps, pageData, addon, base, toc, slots, children }: Props) => {
    const [download, setDownload] = useState(addon?.download);

    useEffect(() => {
      const entry = addon?.entry;
      if (!entry) return;

      let cancelled = false;
      loadAddonDownloads().then((downloads) => {
        const latest = downloads.get(entry);
        if (!cancelled && latest) setDownload(latest);
      });

      return () => {
        cancelled = true;
      };
    }, [addon?.entry]);

    const actions: ReactNode[] = [
      slots["core:markdown"]?.element,
      slots["core:view-options"]?.element,
    ].filter(Boolean);
    const footer = Object.values(slots).flatMap((slot) =>
      slot?.region === "footer" ? [slot.element] : [],
    );

    const addonIndex = isAddonIndex(pageData.path);
    const addons = addonIndex ? listAddons(layoutProps.tree.children, pageData.url) : [];

    return (
      <DocsLayout {...layoutProps}>
        <DocsPage toc={toc} full={pageData.full}>
          <header className="flex flex-col gap-4 border-b pb-6">
            <div>
              <h1 className="text-[1.75em] font-semibold">{pageData.title}</h1>
              {pageData.description && (
                <p className="mt-2 text-fd-muted-foreground">{pageData.description}</p>
              )}
            </div>
            {(addon?.source || addon?.download) && (
              <div className="flex flex-wrap gap-2">
                {addon?.source && (
                  <a
                    href={addon.source}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-md bg-fd-secondary px-3 py-1.5 text-sm font-medium text-fd-secondary-foreground no-underline hover:bg-fd-accent"
                  >
                    Source Code
                  </a>
                )}
                {download && (
                  <a
                    href={download}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-md bg-fd-primary px-3 py-1.5 text-sm font-medium text-fd-primary-foreground no-underline hover:opacity-90"
                  >
                    Download
                  </a>
                )}
              </div>
            )}
            {actions.length > 0 && <div className="flex flex-row items-center gap-2">{actions}</div>}
          </header>
          <DocsBody>{children}</DocsBody>
          {addonIndex && <AddonList items={addons} base={base} />}
          {pageData.lastModified && <PageLastUpdate date={pageData.lastModified} />}
          {footer}
        </DocsPage>
      </DocsLayout>
    );
  },
);
