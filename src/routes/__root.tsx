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
import { pageMeta, SITE } from "../lib/seo";
import {
  clearChunkReloadFlag,
  isChunkLoadError,
  recoverFromChunkLoadError,
} from "../lib/chunk-recovery";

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
  const chunkError = isChunkLoadError(error);

  useEffect(() => {
    recoverFromChunkLoadError(error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          {chunkError ? "Updating the site…" : "This page didn't load"}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {chunkError
            ? "A newer version was deployed. Refreshing should fix this."
            : "Something went wrong on our end. You can try refreshing or head back home."}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              if (chunkError) {
                window.location.reload();
                return;
              }
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {chunkError ? "Refresh" : "Try again"}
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
  { to: "/portfolio", label: "Portfolio" },
  { to: "/insights", label: "Insights" },
] as const;

function Brand({ variant = "on-dark" }: { variant?: "on-dark" | "on-light" }) {
  const src = variant === "on-light" ? "/brand/logo-light.svg" : "/brand/logo-white.svg";
  return (
    <Link to="/" className={"brand brand-" + variant}>
      <img src={src} alt={SITE.name} className="brand-logo" width={168} height={84} />
    </Link>
  );
}

function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.matchMedia("(min-width: 981px)").matches) setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className="nav">
      <div
        className={"nav-backdrop" + (open ? " open" : "")}
        onClick={close}
        aria-hidden="true"
      />
      <div className="wrap nav-inner">
        <Brand />
        <nav className={"nav-links" + (open ? " open" : "")} aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={item.to === "/" ? { exact: true } : {}}
              activeProps={{ className: "active" }}
              onClick={close}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/founder-sprint"
            className="nav-cta"
            activeProps={{ className: "nav-cta" }}
            onClick={close}
          >
            Pitch Your Idea ↗
          </Link>
        </nav>
        <button
          className="menu"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="menu-icon" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>
    </header>
  );
}

const footerServices = [
  { name: "Venture Building", to: "/venture-building" },
  { name: "Launch & GTM", to: "/launch-gtm" },
  { name: "Venture Deals", to: "/venture-deals" },
  { name: "Market Entry", to: "/market-entry" },
  { name: "Investment Strategy", to: "/investment-strategy" },
  { name: "Mentorship & Advisory", to: "/mentorship-advisory" },
] as const;

function SiteFooter() {
  return (
    <footer>
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Brand variant="on-dark" />
          <strong className="footer-tagline">{SITE.tagline}</strong>
          <p>{SITE.mission}</p>
        </div>
        <div>
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/portfolio">Portfolio</Link>
          <Link to="/insights">Insights</Link>
          <Link to="/founder-sprint">Founder Sprint</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h4>Services</h4>
          {footerServices.map((item) => (
            <Link key={item.name} to={item.to}>
              {item.name}
            </Link>
          ))}
        </div>
        <div>
          <h4>Connect</h4>
          <Link to="/founder-sprint">Pitch Your Idea</Link>
          <a href="mailto:hello@mcubeventure.com">hello@mcubeventure.com</a>
          <span>Kathmandu, Nepal</span>
        </div>
      </div>
      <div className="wrap copyright">
        <span>© 2026 {SITE.name}</span>
        <nav className="footer-legal" aria-label="Legal">
          <Link to="/terms">Terms &amp; Conditions</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/payments-and-refunds">Payment &amp; Refunds</Link>
        </nav>
        <span>
          Made by{" "}
          <a href="https://jaidip.com.np" target="_blank" rel="noopener noreferrer">
            JD
          </a>
        </span>
      </div>
    </footer>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: "Mcube Venture" },
      ...pageMeta({ title: SITE.seoTitle, description: SITE.description }),
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Hanken+Grotesk:ital,wght@0,400..900;1,400..900&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon.ico", sizes: "32x32" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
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

  useEffect(() => {
    clearChunkReloadFlag();

    const onUnhandled = (event: PromiseRejectionEvent) => {
      if (recoverFromChunkLoadError(event.reason)) {
        event.preventDefault();
      }
    };

    window.addEventListener("unhandledrejection", onUnhandled);
    return () => window.removeEventListener("unhandledrejection", onUnhandled);
  }, []);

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
