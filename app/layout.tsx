import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Meta Ads Growth Agent",
  description:
    "Smart prospecting cockpit for Meta ads and GoHighLevel experts who want to find and nurture high-intent leads across social channels."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
