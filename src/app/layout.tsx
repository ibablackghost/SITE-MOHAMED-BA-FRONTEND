import type { Metadata, Viewport } from "next";
import { Jost, Source_Serif_4 } from "next/font/google";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ELA Conciergerie — Voyages & services premium au Sénégal",
    template: "%s | ELA Conciergerie",
  },
  description:
    "Réservez voitures, villas, événements et transferts privés avec ELA Conciergerie.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${jost.variable} ${sourceSerif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col overflow-x-hidden bg-white font-sans text-[var(--ela-black)]">
        {children}
      </body>
    </html>
  );
}
