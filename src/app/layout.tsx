import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { COMPANY_INFO } from "@/data/ultroniq-data";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/common/MotionWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY_INFO.siteUrl),
  title: {
    default: "Enterprise IT Lifecycle Partner | Ultroniq IT Solution",
    template: "%s | Ultroniq IT Solution",
  },
  description:
    "The technology lifecycle partner for enterprises, PSUs, and government bodies worldwide. End-to-end IT consultation, custom hardware, and security.",
  keywords: [
    "Ultroniq IT Solution",
    "Enterprise IT Lifecycle Partner",
    "IT Consultation",
    "Custom Hardware",
    "Enterprise Security Architecture",
    "Vextra AI-ERP",
    "Assembled HPC Solutions",
    "Managed ITSM",
    "Global Field Engineering",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: COMPANY_INFO.siteUrl,
    siteName: COMPANY_INFO.name,
    title: "Enterprise IT Lifecycle Partner | Ultroniq IT Solution",
    description:
      "The technology lifecycle partner for enterprises, PSUs, and government bodies worldwide. End-to-end IT consultation, custom hardware, and security.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Enterprise IT Lifecycle Partner | Ultroniq IT Solution",
    description:
      "The technology lifecycle partner for enterprises, PSUs, and government bodies worldwide. End-to-end IT consultation, custom hardware, and security.",
  },
  icons: {
    icon: "/logo/ultroniq-mark.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-950">
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-blue-700 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
