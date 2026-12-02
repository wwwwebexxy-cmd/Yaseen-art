import type { Metadata } from "next";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";
import FloatingContact from "../components/FloatingContact";

export const metadata: Metadata = {
  title: "Yaseen Art & Decor LLC | Interior Design & Installation",
  description:
    "Yaseen Art & Decor LLC brings 15 years of interior design and installation experience to custom sculptures, decorative features, GRC, GRP, EIFS and bespoke spaces.",
  icons: {
    icon: "/yaseen-art-decor-logo.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Navbar />
        <div className="flex-1">
          {children}
        </div>
        <Footer />
        <ScrollToTop />
        <FloatingContact />
      </body>
    </html>
  );
}
