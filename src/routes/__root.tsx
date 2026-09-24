import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
] as const;

function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className={"brand" + (light ? " light-brand" : "")}>
      <span className="brand-mark">
        <i></i>
        <i></i>
        <i></i>
      </span>
      <b>
        MCUBE
        <br />
        VENTURE
      </b>
    </Link>
  );
}

function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <Brand />
        <nav className={"nav-links" + (open ? " open" : "")}>
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={item.to === "/" ? { exact: true } : undefined}
              activeProps={{ className: "active" }}
              onClick={close}
            >
              {item.label}
            </Link>
          ))}
          <Link to="/contact" className="nav-cta" onClick={close}>
            Start a conversation ↗
          </Link>
        </nav>
        <button className="menu" aria-label="Toggle navigation" onClick={() => setOpen((o) => !o)}>
          ☰
        </button>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer>
      <div className="wrap footer-grid">
        <div>
          <Brand light />
          <p>From an ambitious idea to a venture built for growth.</p>
        </div>
        <div>
          <small>EXPLORE</small>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
        </div>
        <div>
          <small>CONNECT</small>
          <Link to="/contact">Start a conversation</Link>
          <a href="mailto:hello@mcubeventure.com">hello@mcubeventure.com</a>
          <span>Kathmandu, Nepal</span>
        </div>
        <div className="footer-note">
          <small>BUILDING FROM NEPAL</small>
          <strong>
            For markets
            <br />
            that matter.
          </strong>
        </div>
      </div>
      <div className="wrap copyright">
        <span>© 2026 Mcube Venture</span>
        <span>General information only. Not financial or investment advice.</span>
      </div>
    </footer>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Mcube Venture | Venture Studio in Nepal" },
      {
        name: "description",
        content:
          "We help founders validate ideas, build products, launch ventures and prepare for investment from Nepal.",
      },
      { name: "author", content: "Mcube Venture" },
      { property: "og:title", content: "Mcube Venture | Venture Studio in Nepal" },
      {
        property: "og:description",
        content:
          "We help founders validate ideas, build products, launch ventures and prepare for investment from Nepal.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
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
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="site">
        <SiteHeader />
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
        <SiteFooter />
      </div>
    </QueryClientProvider>
  );
}
