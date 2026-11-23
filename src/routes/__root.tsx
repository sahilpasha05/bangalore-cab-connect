import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingWhatsApp } from "@/components/site/WhatsAppButton";
import { BookingDialog } from "@/components/site/BookingDialog";
import { StickyBookBar } from "@/components/site/StickyBookBar";
import { TapTracker } from "@/components/site/TapTracker";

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

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "google-site-verification", content: "SWqnDS9ovNe1NMWg9p-u5-K9lzuNt1oaV557_vnI0Xk" },
      { title: "Bangalore Cab Rental — Premium Cab Booking in Bangalore" },
      { name: "description", content: "Premium cab rental in Bangalore. Airport transfers, outstation trips & local rentals. Book online or call." },
      { property: "og:title", content: "Bangalore Cab Rental — Premium Cab Booking" },
      { property: "og:description", content: "Airport transfers, outstation & local rentals. Book online." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://www.bangalorecabrental.com/og-image.png" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
    // Load web fonts without blocking first paint; text shows in the fallback font until they arrive.
    scripts: [
      {
        children: `(function(){var l=document.createElement("link");l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Instrument+Serif&display=swap";l.media="print";l.onload=function(){l.media="all"};document.head.appendChild(l)})();`,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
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
  return (
    <div className="flex min-h-screen flex-col bg-background pb-[68px] text-foreground md:pb-0">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <BookingDialog />
      <StickyBookBar />
      <TapTracker />
    </div>
  );
}
