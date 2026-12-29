import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import { assetUrl, siteUrl } from "@/lib/site";

const manrope = localFont({
  src: "./fonts/manrope-latin.woff2",
  weight: "500 800",
  variable: "--font-manrope",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "400 600",
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "Renato Roldan Jr — Graphic Designer",
  description:
    "Portfolio of Renato Roldan Jr, a graphic designer specializing in branding, social media design, UI/UX, and digital design.",
  alternates: { canonical: siteUrl() },
  icons: { icon: assetUrl("/favicon.ico") },
  openGraph: {
    title: "Renato Roldan Jr — Graphic Designer",
    description:
      "Branding, social media design, UI/UX, and digital design — selected work.",
    type: "website",
    url: siteUrl(),
    siteName: "Renato Roldan Jr",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <body className="font-body bg-paper text-ink antialiased">
        <ScrollProgress />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
