import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.straightedgehotel.com"),
  title: { default: "StraightEdge Hotel & Suites | Okeigbo, Ondo State", template: "%s | StraightEdge Hotel & Suites" },
  description: "Plan a stay or an event at StraightEdge Hotel & Suites in Okeigbo, Ondo State, Nigeria.",
  openGraph: { type: "website", siteName: "StraightEdge Hotel & Suites", images: [{ url: "/hero.jpg", alt: "StraightEdge Hotel exterior" }] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG">
      <body>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Header />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
