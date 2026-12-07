import type { Metadata } from "next";
import { Jost } from "next/font/google";
import "./globals.css";

const jost = Jost({
  variable: "--font-jost",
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
    <html lang="fr" className={`${jost.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-[var(--ela-black)] font-sans">
        {children}
      </body>
    </html>
  );
}
