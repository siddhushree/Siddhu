import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Siddhushree Mididoddi — Data Science & Full Stack Developer",
  description:
    "Final-year B.Tech CSE (Data Science) student at Vaagdevi College of Engineering. Building full-stack apps and ML-powered solutions.",
  keywords: [
    "Siddhushree Mididoddi",
    "portfolio",
    "data science",
    "full stack developer",
    "ML",
    "Next.js",
    "React",
  ],
  authors: [{ name: "Siddhushree Mididoddi" }],
  openGraph: {
    type: "website",
    title: "Siddhushree Mididoddi — Portfolio",
    description:
      "Data Science student & Full Stack developer. Open to work.",
    siteName: "Siddhushree Mididoddi Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Siddhushree Mididoddi — Portfolio",
    description: "Data Science student & Full Stack developer. Open to work.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans bg-background text-text-primary antialiased">
        {children}
      </body>
    </html>
  );
}
