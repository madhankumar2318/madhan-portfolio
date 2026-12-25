import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Madhan Kumar S | Software Engineer & AI Developer",
  description:
    "Explore the portfolio of Madhan Kumar S, an AI and Data Science undergraduate specializing in Java, Spring Boot, full-stack development, and AI-powered applications.",
  keywords: [
    "Madhan Kumar S",
    "Aspiring Software Engineer",
    "Full Stack Developer",
    "Full-Stack Developer",
    "Java",
    "Spring Boot",
    "Next.js",
    "React",
    "Portfolio",
  ],
  authors: [{ name: "Madhan Kumar S" }],
  openGraph: {
    title: "Madhan Kumar S | Software Engineer & AI Developer",
    description:
      "Explore the portfolio of Madhan Kumar S, an AI and Data Science undergraduate specializing in Java, Spring Boot, full-stack development, and AI-powered applications.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Madhan Kumar S | Software Engineer & AI Developer",
    description:
      "Explore the portfolio of Madhan Kumar S, an AI and Data Science undergraduate specializing in Java, Spring Boot, full-stack development, and AI-powered applications.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#040917",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} dark`}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/hero-workspace.webp"
          type="image/webp"
          fetchPriority="high"
        />
      </head>
      <body className="min-h-screen bg-[#040917] text-[#F5F7FA] antialiased selection:bg-[#4C8DFF]/30 selection:text-[#F5F7FA]">
        {children}
      </body>
    </html>
  );
}
