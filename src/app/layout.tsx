import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Devin | The AI Software Engineer",
  description:
    "Devin is an AI software engineer. Use Devin to plan and execute complex engineering tasks, from code migrations to on-call incident resolution.",
  icons: {
    icon: [
      { url: "/seo/favicon.ico", sizes: "48x48" },
      { url: "/seo/icon.png", sizes: "568x568" },
    ],
    apple: [{ url: "/seo/apple-icon.png", sizes: "180x180" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-devin-white text-devin-black">
        {children}
      </body>
    </html>
  );
}
