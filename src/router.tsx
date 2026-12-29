import { createRouter } from "@tanstack/react-router";

import { routeTree } from "./routeTree.gen";

export const getRouter = () =>
  createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreload: "intent",
    // A short cross-fade between pages. styles.css turns it off for reduced motion.
    defaultViewTransition: true,
  });
