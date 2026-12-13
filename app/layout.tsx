import type { Metadata } from "next";
import { Mountains_of_Christmas, Nunito } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  weight: ["400", "600", "700", "800"],
  subsets: ["latin"],
});

const mountainsOfChristmas = Mountains_of_Christmas({
  variable: "--font-mountains-of-christmas",
  weight: ["700"],
  subsets: ["latin"],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "Santa's Workshop Gift Finder",
  description:
    "Three elves debate gift ideas for your budget, and Santa makes the final pick.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} ${mountainsOfChristmas.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col text-[var(--snow)] selection:bg-[var(--gold)]/30 selection:text-[var(--snow)]">
        {children}
      </body>
    </html>
  );
}
