import "./globals.css";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";

config.autoAddCss = false;
import { ReactNode } from "react";
import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono, DM_Serif_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";

const sans = Space_Grotesk({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });
const serif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.mohitchandel.in"),
  title: "Mohit Chandel | CTO at TourPublish, full-stack developer",
  description:
      "Full-stack developer and CTO at TourPublish. I build and run MarklyKit, LadderOwl and Solo Female Travel Hub.",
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
  colorScheme: "dark",
  openGraph: {
    title: "Mohit Chandel | CTO at TourPublish",
    description:
      "Full-stack developer and CTO at TourPublish. I build and run MarklyKit, LadderOwl and Solo Female Travel Hub.",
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
      "Full-stack developer and CTO at TourPublish. I build and run MarklyKit, LadderOwl and Solo Female Travel Hub.",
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
        className={`${sans.variable} ${mono.variable} ${serif.variable} bg-[#0b0b0d] font-sans text-[#f3efe9] antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
