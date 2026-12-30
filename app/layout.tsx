import "./globals.css";
import { ReactNode } from "react";
import type { Metadata } from "next";
import { Archivo, Inter_Tight } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";

const sans = Inter_Tight({ subsets: ["latin"], variable: "--font-sans" });
const display = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mohitchandel.in"),
  title: "Mohit Chandel | CTO at TourPublish, full-stack developer",
  description:
      "Full-stack developer and CTO at TourPublish. I build and run MarklyKit, LadderOwl, Solo Female Travel Hub and FloatSites.",
  generator: "Next.js",
  applicationName: "Mohit Chandel",
  keywords: [
    "freelance",
    "developer",
    "freelance developer",
    "frontend",
    "react",
    "frontend developer",
    "full stack developer",
    "CTO",
    "TourPublish",
    "MarklyKit",
    "LadderOwl",
    "FloatSites",
    "SaaS",
    "next.js developer",
    "smart contracts",
    "solidity",
    "web3",
    "blockchain",
    "ethereum",
    "web3 developer",
    "frontend engineer",
    "creative",
    "creative developer",
    "creative engineer",
    "tech",
    "India",
    "software",
    "software developer",
    "portfolio",
    "frontend developer portfolio",
    "creative developer portfolio",
  ],
  openGraph: {
    title: "Mohit Chandel | CTO at TourPublish",
    description:
      "Full-stack developer and CTO at TourPublish. I build and run MarklyKit, LadderOwl, Solo Female Travel Hub and FloatSites.",
    url: "https://www.mohitchandel.in/",
    siteName: "www.mohitchandel.in",
    images: [
      {
        url: "/profile.png",
        width: 900,
        height: 1200,
        alt: "Mohit Chandel",
      },
    ],
    locale: "en-US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Mohit Chandel | CTO at TourPublish",
    description:
      "Full-stack developer and CTO at TourPublish. I build and run MarklyKit, LadderOwl, Solo Female Travel Hub and FloatSites.",
    creator: "mohitchandel",
    creatorId: "1243720976552144897",
    images: [
      "/profile.png",
    ],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: false,
      noimageindex: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body
        className={`${sans.variable} ${display.variable} bg-black font-sans text-[#f4f4f4] antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
