import { useEffect } from "react";

/**
 * Sets `document.title` to `title` on mount and whenever it changes.
 *
 * Useful for pages where the HTML <title> lives outside React (static
 * index.html) and needs to be updated once the app boots, or per-route
 * once a router is introduced. Calling this hook means the page may
 * briefly show the static HTML title before the effect runs.
 */
export function useDocumentTitle(title: string): void {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
