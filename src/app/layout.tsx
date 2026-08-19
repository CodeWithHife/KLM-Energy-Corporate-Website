import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "KLM Energy — Premium Renewable Energy Solutions",
  description:
    "Leading renewable energy solutions provider in Africa. Solar PV system design, battery backup, street lighting, energy audits & maintenance.",
  icons: {
    icon: "/logo/logo.jpeg",
    shortcut: "/logo/logo.jpeg",
    apple: "/logo/logo.jpeg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${playfair.variable} h-full scroll-smooth antialiased`}
    >
      <body
        suppressHydrationWarning
        className={`${inter.className} min-h-full flex flex-col bg-[#06150c] text-[#f8f6f0]`}
      >
        {children}
      </body>
    </html>
  );
}
