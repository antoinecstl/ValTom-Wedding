import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Great_Vibes, Jost } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-serif" });
const script = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--font-script" });
const sans = Jost({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-sans" });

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
