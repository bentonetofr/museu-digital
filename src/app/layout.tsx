import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Museu Digital de Personagens",
  description:
    "Um portfólio visual cinematográfico para personagens de RPG, escrita criativa e universos autorais.",
  keywords: ["RPG", "personagens", "fantasia", "museu digital", "portfólio"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="noise-overlay">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body
        style={{
          fontFamily: "'Crimson Text', Georgia, serif",
          background: "#08080e",
        }}
      >
        {children}
      </body>
    </html>
  );
}
