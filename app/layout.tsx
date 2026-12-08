import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const purno = localFont({
  src: "./fonts/bcc-purno-black.woff2",
  weight: "900",
  display: "swap",
});

export const metadata: Metadata = {
  title: "বাংলা চলচ্চিত্র",
  description: "বাংলা চলচ্চিত্রের সংগ্রহশালা",
  metadataBase: new URL("https://banglamovies.sayed.page/"),
  icons: [
    {
      rel: "icon",
      type: "image/png",
      sizes: "32x32",
      url: "/favicon-32x32.png",
    },
    {
      rel: "icon",
      type: "image/png",
      sizes: "16x16",
      url: "/favicon-16x16.png",
    },
    {
      rel: "apple-touch-icon",
      sizes: "180x180",
      url: "/apple-touch-icon.png",
    },
    {
      rel: "android-chrome",
      sizes: "192x192",
      url: "/android-chrome-192x192.png",
    },
    {
      rel: "safari-pinned-tab",
      sizes: "180x180",
      url: "/safari-pinned-tab.svg",
    },
  ],
  openGraph: {
    images: "/og.jpg",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn">
      <body className={`${purno.className} flex flex-col min-h-screen`}>
        <a className="skip-link" href="#main-content">মূল বিষয়বস্তুতে যান</a>
        <Navbar />
        <main id="main-content" tabIndex={-1} className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
