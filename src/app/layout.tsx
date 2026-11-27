import type { Metadata, Viewport } from "next";
import { Archivo, Bodoni_Moda } from "next/font/google";
import "./globals.css";
import { site, services, packages, areasServed } from "@/data/site";
import SmoothScroll from "@/components/SmoothScroll";
import RevealProvider from "@/components/RevealProvider";
import Loader from "@/components/Loader";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BookCta from "@/components/BookCta";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const descriptionEs =
  "Fotografía editorial, retratos creativos y light painting en Querétaro para artistas, músicos, moda y marcas. Conoce el trabajo de LUMENDE.";

// Structured data: an area-service photography studio (no public address).
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${site.url}/#business`,
  name: "LUMENDE",
  alternateName: "LUMENDE Studio",
  description: descriptionEs,
  url: site.url,
  image: `${site.url}/media/hero/hero-01-1280.webp`,
  email: site.email,
  telephone: site.phone.e164,
  hasMap: site.googleProfile,
  priceRange: "$4,000 – $8,000 MXN",
  currenciesAccepted: "MXN",
  areaServed: areasServed.map((name) => ({ "@type": "City", name })),
  geo: { "@type": "GeoCoordinates", latitude: 20.5888, longitude: -100.3899 },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: site.phone.e164,
    email: site.email,
    contactType: "customer service",
    areaServed: "MX",
    availableLanguage: ["es", "en"],
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Sesiones de fotografía en Querétaro",
    itemListElement: packages.map((p) => ({
      "@type": "Offer",
      name: `Sesión ${p.name}`,
      description: p.includes.map((i) => i.es).join(", "),
      url: `${site.url}/commissions#tarifas`,
      priceSpecification: {
        "@type": "PriceSpecification",
        price: p.price,
        minPrice: p.price,
        priceCurrency: "MXN",
      },
      itemOffered: { "@type": "Service", name: `Fotografía — paquete ${p.name}`, areaServed: "Querétaro" },
    })),
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Querétaro",
    addressRegion: "Querétaro",
    addressCountry: "MX",
  },
  sameAs: [site.instagram.url, site.googleProfile, `https://wa.me/${site.whatsapp}`],
  knowsAbout: services.map((s) => s.es),
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Fotógrafo editorial en Querétaro | LUMENDE",
    template: "%s — LUMENDE",
  },
  description: descriptionEs,
  keywords: [
    "Lumende Studio",
    "Fotógrafo editorial Querétaro",
    "Fotógrafo en Querétaro",
    "Sesión de fotos Querétaro",
    "Fotógrafo profesional Querétaro",
    "Fotógrafo Juriquilla",
    "Fotógrafo Corregidora",
    "Sesión de fotos creativa Querétaro",
    "Fotografía creativa México",
    "Fotógrafo de moda Querétaro",
    "Fotografía experimental",
    "Light painting",
    "Retrato creativo",
    "Editorial Photographer Querétaro",
    "Creative Photographer Mexico",
  ],
  authors: [{ name: "LUMENDE" }],
  openGraph: {
    type: "website",
    siteName: "LUMENDE",
    title: "Fotógrafo editorial en Querétaro | LUMENDE",
    description: descriptionEs,
    url: site.url,
    locale: "es_MX",
    alternateLocale: ["en_US"],
    images: [
      {
        url: "/media/hero/hero-01-1280.webp",
        width: 1280,
        alt: "LUMENDE — figuras trazadas con luz roja y azul",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fotógrafo editorial en Querétaro | LUMENDE",
    description: descriptionEs,
  },
  alternates: { canonical: "/" },
  formatDetection: { telephone: false },
  other: {
    "geo.region": "MX-QUE",
    "geo.placename": "Querétaro",
    "geo.position": "20.5888;-100.3899",
    ICBM: "20.5888, -100.3899",
  },
};

export const viewport: Viewport = {
  themeColor: "#060606",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Applies the visitor's saved language before first paint (no flash).
const langInit = `try{var l=localStorage.getItem('lumende-lang');if(l==='en'){document.documentElement.dataset.lang='en';document.documentElement.lang='en';}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${archivo.variable} ${bodoni.variable} antialiased`}
    >
      <body className="min-h-screen bg-ground text-ink">
        <script dangerouslySetInnerHTML={{ __html: langInit }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <SmoothScroll />
        <RevealProvider />
        <Loader />
        <Nav />
        <main>{children}</main>
        <Footer />
        <BookCta />
      </body>
    </html>
  );
}
