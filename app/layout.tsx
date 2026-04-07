import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Valentine & Thomas | Notre Mariage",
  description: "Bienvenue sur le site de notre mariage ! Retrouvez ici toutes les informations utiles pour célébrer cette journée unique avec nous.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
