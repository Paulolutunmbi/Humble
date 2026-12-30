import newsreader from "@fontsource-variable/newsreader/files/newsreader-latin-opsz-normal.woff2?url";
import grotesk from "@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2?url";
import {
  createRootRoute,
  HeadContent,
  Link,
  Outlet,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

import { Contact, Footer, Header } from "@/components/layout";
import { site } from "@/data/site";
import appCss from "../styles.css?url";

const font = (href: string) => ({
  rel: "preload",
  as: "font",
  type: "font/woff2",
  href,
  crossOrigin: "anonymous" as const,
});

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: site.fullName },
      { name: "theme-color", content: "#faf9f6" },
    ],
    links: [
      font(newsreader),
      font(grotesk),
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
  }),
  shellComponent: Shell,
  component: Outlet,
  notFoundComponent: NotFound,
  errorComponent: ErrorPage,
});

function Shell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Contact />
        <Footer />
        <Scripts />
      </body>
    </html>
  );
}

function NotFound() {
  return (
    <div className="message wrap">
      <title>Page not found | Paul Olutunmbi</title>
      <meta name="robots" content="noindex" />
      <h1>This page doesn’t exist.</h1>
      <p>
        The link may be old or mistyped. <Link to="/">Go to the home page</Link>.
      </p>
    </div>
  );
}

function ErrorPage({ reset }: ErrorComponentProps) {
  return (
    <div className="message wrap">
      <h1>This page didn’t load.</h1>
      <p>
        <button type="button" className="text-button" onClick={reset}>
          Try again
        </button>{" "}
        or <a href="/">go to the home page</a>.
      </p>
    </div>
  );
}
