import type { Metadata } from "next";
import { Lora, Manrope } from "next/font/google";
import { profile } from "@/data/profile";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: `${profile.name} | Food Science & Nutrition`,
  description:
    "A thoughtful, evidence-informed approach to nutrition, food, and everyday wellbeing.",
  openGraph: {
    title: `${profile.name} | Food Science & Nutrition`,
    description:
      "A thoughtful, evidence-informed approach to nutrition, food, and everyday wellbeing.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${lora.variable}`}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
