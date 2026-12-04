const ADDON_LIST_URL = "https://bettergui-mc.github.io/Addon-List/addons.json";

type AddonListEntry = {
  "direct-link"?: string;
};

let cached: Promise<Map<string, string>> | undefined;

/**
 * Download links published by the Addon-List repository, keyed by entry name.
 * Loaded once in the browser, so addon releases do not require rebuilding the docs.
 * Falls back to an empty map so a network failure keeps the frontmatter link.
 */
export function loadAddonDownloads() {
  cached ??= fetch(ADDON_LIST_URL)
    .then(async (response) => {
      const downloads = new Map<string, string>();
      if (!response.ok) return downloads;

      const data = (await response.json()) as Record<string, AddonListEntry>;
      for (const [name, entry] of Object.entries(data)) {
        if (entry["direct-link"]) downloads.set(name, entry["direct-link"]);
      }
      return downloads;
    })
    .catch(() => new Map<string, string>());

  return cached;
}
