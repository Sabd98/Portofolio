import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import { Footer } from "./_components/Footer";
import { Navbar } from "./_components/Navbar";
import { ScrollProgress } from "./_components/ScrollProgress";
import { ScrollToTop } from "./_components/ScrollToTop";
import { SkipLink } from "./_components/SkipLink";
import { AppProviders } from "./_providers/AppProviders";
import "./globals.css";

const font = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-instrument-sans",
});

export const metadata: Metadata = {
  title: "Sabda's Portfolio",
  description: "By Sabda Avicenna",
  icons: { icon: "/favicon-64.png" },
};

// Runs before first paint so dark mode does not flash. Without a saved theme, for example on the
// first visit or when storage is blocked, it follows the system setting.
const themeScript = `(function(){var t=null;try{t=localStorage.getItem("theme")}catch(e){}var d=t===null?matchMedia("(prefers-color-scheme: dark)").matches:t==="dark";document.documentElement.classList.toggle("dark",d)})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={font.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <AppProviders>
          <SkipLink />
          <ScrollProgress />
          <Navbar />
          <main id="content" tabIndex={-1} className="outline-none">
            {children}
          </main>
          {/* Set on the server: the browser's year can differ from the prerendered one. */}
          <Footer year={new Date().getFullYear()} />
          <ScrollToTop />
        </AppProviders>
      </body>
    </html>
  );
}
