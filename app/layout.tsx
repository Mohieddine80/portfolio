import type { Metadata } from "next";
import "./globals.css";
import "./ongoing.css";
import { LangProvider } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Mohieddine Hamoudi — Portfolio",
  description: "Élève ingénieur en Technologies de l'Information pour la Santé. L'histoire de trois projets construits de zéro.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800&family=Public+Sans:wght@400;500;600&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
