import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/dm-sans";
import { brand, siteUrl } from "../data/site";
import "./globals.css";

const title = `${brand} | Instalação de ar-condicionado`;
const description = "Instalação de ar-condicionado split, higienização e reinstalação. Peça um orçamento pelo WhatsApp.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: true },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: siteUrl,
    siteName: brand,
    title,
    description,
    images: [{
      url: `${siteUrl}images/instalacao-split.jpg`,
      alt: "Técnico instalando um ar-condicionado split",
    }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
