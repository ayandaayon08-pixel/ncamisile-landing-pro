import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ncamisile Glow Bar – Natural Skincare · Luxury & Glow",
  description: "Premium natural skincare from South Africa. Turmeric oil, glow soap, body scrubs and more. Order via WhatsApp.",
  keywords: "turmeric skincare South Africa, glow skin products, natural skincare near me, beauty products South Africa",
  openGraph: {
    title: "Ncamisile Glow Bar",
    description: "Glow Naturally. Feel Confident. Premium natural skincare handcrafted in South Africa.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/logo.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Playfair+Display:ital,wght@0,400;0,500;0,700;1,400&family=Jost:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}