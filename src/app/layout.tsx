import type { Metadata, Viewport } from "next";
import { Poppins, Inter, Hind_Siliguri, Anek_Bangla } from "next/font/google";
import "./globals.css";
import { content } from "@/content/site";
import { siteConfig } from "@/config/site";
import { LanguageProvider } from "@/lib/language-context";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const anekBangla = Anek_Bangla({
  variable: "--font-anek-bangla",
  subsets: ["bengali", "latin"],
  display: "swap",
});

const defaultMeta = content[siteConfig.defaultLang].meta;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.website),
  title: {
    default: defaultMeta.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: defaultMeta.description,
  keywords: [
    "Aangina City Purbachal",
    "Purbachal plot",
    "Salsabil Assets Limited",
    "residential plot Dhaka",
    "Purbachal RAJUK New Town",
  ],
  authors: [{ name: "Salsabil Assets Limited" }],
  icons: {
    icon: "/assets/icon-square.png",
    shortcut: "/favicon.ico",
    apple: "/assets/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    url: siteConfig.website,
    siteName: siteConfig.name,
    title: defaultMeta.title,
    description: defaultMeta.description,
    images: [{ url: siteConfig.ogImage, width: 1254, height: 1254, alt: siteConfig.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultMeta.title,
    description: defaultMeta.description,
    images: [siteConfig.ogImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#14532D",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "RealEstateAgent",
      name: "Salsabil Assets Limited",
      url: siteConfig.website,
      logo: `${siteConfig.website}${siteConfig.logo}`,
      image: `${siteConfig.website}${siteConfig.ogImage}`,
      telephone: siteConfig.phones,
      email: siteConfig.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.addresses.corporate,
        addressLocality: "Dhaka",
        addressCountry: "BD",
      },
      sameAs: [siteConfig.social.facebook, siteConfig.social.instagram],
    },
    {
      "@type": "Place",
      name: "Aangina City Purbachal",
      description: defaultMeta.description,
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.addresses.site,
        addressLocality: "Dhaka",
        addressCountry: "BD",
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang={content[siteConfig.defaultLang].htmlLang}
      data-lang={siteConfig.defaultLang}
      className={`${poppins.variable} ${inter.variable} ${hindSiliguri.variable} ${anekBangla.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-bg text-ink antialiased" suppressHydrationWarning>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
