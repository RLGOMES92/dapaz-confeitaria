import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { CartProvider } from "@/hooks/useCart";
import "./globals.css";

// ─── Fonts ────────────────────────────────────────────────────────
const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  weight: ["400", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

// ─── Business data (Da Paz Confeitaria) ───────────────────────────
const SITE_URL = "https://dapaz-confeitaria.vercel.app";
const DESCRIPTION =
  "Da Paz Confeitaria em Vila Andrade, Morumbi, São Paulo: bolos de pote R$10–R$12 na pronta entrega e bolos personalizados por encomenda (mín. 48h, 50% de sinal via Pix). Rua Cascado, 38 — seg a sex 9h–18h, sáb 9h–13h. Peça pelo WhatsApp (11) 95179-9052.";

// ─── Metadata ─────────────────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Da Paz Confeitaria | Bolos Personalizados em Morumbi, São Paulo",
  description: DESCRIPTION,
  keywords: [
    "Da Paz Confeitaria",
    "bolo personalizado Morumbi",
    "bolo personalizado Vila Andrade",
    "bolo de pote Vila Andrade",
    "bolo de pote Morumbi",
    "confeitaria Vila Andrade",
    "confeitaria Morumbi",
    "bolo de festa São Paulo",
    "encomenda de bolo São Paulo",
    "bolo mesversário",
  ],
  alternates: {
    canonical: SITE_URL + "/",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Da Paz Confeitaria",
  },
  openGraph: {
    title: "Da Paz Confeitaria | Bolos Personalizados em Morumbi, São Paulo",
    description: DESCRIPTION,
    url: SITE_URL + "/",
    siteName: "Da Paz Confeitaria",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Da Paz Confeitaria | Bolos Personalizados em Morumbi, São Paulo",
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#C4826A",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

// ─── JSON-LD: Bakery schema (local SEO) ───────────────────────────
// No geo coordinates: not verified, so geo is omitted on purpose.
const bakerySchema = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: "Da Paz Confeitaria",
  description:
    "Confeitaria artesanal em Vila Andrade, São Paulo. Bolos de pote fresquinhos por R$10 a R$12 e bolos personalizados por encomenda, com mínimo de 48h e 50% de sinal via Pix. Atendemos Vila Andrade, Morumbi, Panamby, Jardim Sul e Campo Limpo.",
  url: SITE_URL + "/",
  telephone: "+55-11-95179-9052",
  priceRange: "R$ 10 - R$ 12",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua Cascado, 38",
    addressLocality: "São Paulo",
    addressRegion: "SP",
    postalCode: "05734-040",
    addressCountry: "BR",
  },
  openingHours: ["Mo-Fr 09:00-18:00", "Sa 09:00-13:00"],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "13:00",
    },
  ],
  areaServed: [
    { "@type": "Place", name: "Vila Andrade" },
    { "@type": "Place", name: "Morumbi" },
    { "@type": "Place", name: "Panamby" },
    { "@type": "Place", name: "Jardim Sul" },
    { "@type": "Place", name: "Campo Limpo" },
    { "@type": "City", name: "São Paulo" },
  ],
  sameAs: ["https://www.instagram.com/dapaz_confeitaria"],
};

// ─── Layout ───────────────────────────────────────────────────────
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-[#FFF8F3] font-body antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(bakerySchema) }}
        />
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
