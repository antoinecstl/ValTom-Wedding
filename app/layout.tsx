import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Polices intégrées au site (sous-ensemble latin de Google Fonts) : aucun téléchargement au moment du build.
const serif = localFont({
  src: [
    { path: "./fonts/cormorant-garamond.woff2", weight: "300 700", style: "normal" },
    { path: "./fonts/cormorant-garamond-italic.woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
});
const script = localFont({ src: "./fonts/great-vibes.woff2", weight: "400", variable: "--font-script", display: "swap" });
const sans = localFont({ src: "./fonts/jost.woff2", weight: "100 900", variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  title: "Valentine & Thomas · 11 septembre 2027",
  description:
    "Le mariage de Valentine et Thomas, les 11 et 12 septembre 2027 au Château Les Hauts, à Saint-Jean-le-Thomas : programme, accès, hébergements, réponse et liste de mariage.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Valentine & Thomas · 11 septembre 2027",
    description: "Toutes les informations pour célébrer notre mariage avec nous.",
    locale: "fr_FR",
  },
};

export const viewport: Viewport = { themeColor: "#fbf8f2" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${serif.variable} ${script.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
