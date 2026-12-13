import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/app/providers";
import ThemeToggle from "@/components/shared/ThemeToggle";

export const metadata: Metadata = {
  title: "BeyondCare — Support Sri Lankan Children's Homes",
  description: "Privacy-first platform connecting supporters with verified Sri Lankan children's homes and family-strengthening initiatives.",
  keywords: "Sri Lanka, orphanage, children, support, donate, verified homes",
  openGraph: {
    title: "BeyondCare",
    description: "Where support goes beyond care.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Literata:ital,opsz,wght@0,7..72,200..900;1,7..72,200..900&family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&family=Caveat:wght@400;600;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet"/>
      </head>
      <body
        suppressHydrationWarning
        className="antialiased font-body-md bg-background text-on-background paper-grain min-h-screen flex flex-col selection:bg-primary-container selection:text-on-primary-container"
      >
        <Providers>
          <div className="flex-grow flex flex-col">
            {children}
          </div>
          <footer className="w-full border-t border-dashed border-outline-variant/30 py-6 mt-auto">
            <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop flex justify-between items-center">
              <p className="font-label-sm text-on-surface-variant text-xs">
                © {new Date().getFullYear()} BeyondCare. All rights reserved.
              </p>
              <div className="flex items-center gap-2">
                <span className="font-label-sm text-on-surface-variant text-xs hidden sm:block">Theme</span>
                <ThemeToggle />
              </div>
            </div>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
