import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4">
      <div
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: "var(--gradient-mesh)" }}
      />
      <div className="relative max-w-lg text-center">
        <div
          className="font-display text-[12rem] font-bold leading-none tracking-tighter text-foreground/90"
          style={{ fontVariationSettings: "'opsz' 144" }}
        >
          404
        </div>
        <div className="editorial-rule my-6" />
        <h2 className="font-display text-2xl font-semibold tracking-tight">
          This page slipped the net.
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-sm text-muted-foreground text-balance">
          The record you're looking for has either moved, been disqualified, or never made it
          through enrichment.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-elevated)] transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-deep)]"
          >
            Return to dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "LeadLens — A Clinical Lead Enrichment Workspace" },
      {
        name: "description",
        content:
          "Validate, enrich and qualify B2B leads with a 7-point clinical pipeline. Built for revenue teams that obsess over data quality.",
      },
      { name: "author", content: "LeadLens" },
      { property: "og:title", content: "LeadLens — A Clinical Lead Enrichment Workspace" },
      {
        property: "og:description",
        content:
          "Validate, enrich and qualify B2B leads with a 7-point clinical pipeline. Built for revenue teams that obsess over data quality.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Lovable" },
      { name: "twitter:title", content: "LeadLens — A Clinical Lead Enrichment Workspace" },
      {
        name: "twitter:description",
        content:
          "Validate, enrich and qualify B2B leads with a 7-point clinical pipeline. Built for revenue teams that obsess over data quality.",
      },
      {
        property: "og:image",
        content:
          "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/50792676-16a5-4a0e-9be2-ba148bdf7837/id-preview-9a0d5ed3--27cbd4bc-6fc8-4d1c-834c-c2bbd495f91f.lovable.app-1777397863554.png",
      },
      {
        name: "twitter:image",
        content:
          "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/50792676-16a5-4a0e-9be2-ba148bdf7837/id-preview-9a0d5ed3--27cbd4bc-6fc8-4d1c-834c-c2bbd495f91f.lovable.app-1777397863554.png",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700;9..144,800&family=JetBrains+Mono:wght@400;500;600&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return <Outlet />;
}
