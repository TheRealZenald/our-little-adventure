import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://our-little-adventure.dcayling1052.chatgpt.site"),
  title: "Our Little Adventure",
  description: "A romantic scavenger hunt through the places and memories that became ours.",
  openGraph: {
    title: "Our Little Adventure",
    description: "Ten memories. One love story.",
    images: [{ url: "/og.png", width: 1736, height: 907, alt: "Our Little Adventure — Ten memories. One love story." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Little Adventure",
    description: "Ten memories. One love story.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={geist.variable}>{children}</body>
    </html>
  );
}
