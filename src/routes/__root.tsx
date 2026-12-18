import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import appCss from "../styles.css?url";
import sentinelCss from "../sentinel.css?url";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "NUST MCS CTF" },
      { name: "description", content: "NUST MCS CTF, presented by NUST and the Military College of Signals, hosted and powered by SentinalsPrime." },
      { name: "theme-color", content: "#07080c" },
    ],
    links: [
      { rel: "icon", type: "image/png", sizes: "48x48", href: "/favicon-48.png?v=lg" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32.png?v=lg" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png?v=lg" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Barlow:wght@500;600;700;800;900&display=swap",
      },
      { rel: "preload", as: "image", href: "/nust-hd.png?v=sharp" },
      { rel: "preload", as: "image", href: "/mcs-hd.png?v=sharp" },
      { rel: "stylesheet", href: appCss },
      { rel: "stylesheet", href: sentinelCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
    ],
  }),
  component: () => (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="sentinel-theme">
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
