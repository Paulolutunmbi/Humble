import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { leadProjects } from "@/data/projects";
import { routeTree } from "@/routeTree.gen";

// Match routes without rendering: jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  const router = createRouter({ routeTree });

  it.each(["/", ...leadProjects.map((p) => `/work/${p.slug}`)])("matches a page for %s", (path) => {
    expect(router.matchRoutes(path).at(-1)?.routeId).not.toBe(rootRouteId);
  });
});
