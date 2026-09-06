// Single source of truth for assets, links and contact details.
// Swap paths/values here when real photography is supplied by the client,
// see public/assets/README.md for the full list of swappable filenames.

export const siteConfig = {
  name: "Aangina City Purbachal",
  defaultLang: "en" as const,

  // Square mark, used as a fallback logo and for the favicon/apple-touch-icon.
  logo: "/assets/icon-square.png",
  // Horizontal transparent logos, real client artwork. Dark-on-transparent
  // for light backgrounds (navbar), white-on-transparent for dark ones
  // (footer). See Logo.tsx.
  logoHorizontal: "/assets/logo-horizontal.png",
  logoHorizontalWhite: "/assets/logo-horizontal-white.png",
  ogImage: "/assets/og-image.jpg",

  hero: {
    // Real photo of the site's own 180-ft highway (the client's roadside
    // billboards are visible in it), used as the hero section background.
    bg: "/assets/hero-bg.jpg",
    // The reel now plays in the "Why Purbachal, Why Now" section, not the
    // hero itself, since it's a 9:16 vertical video and didn't sit well
    // next to the hero's wide background photo.
    video: "/assets/hero-reel.mp4",
  },
  tour: {
    video: "/assets/tour.mp4",
  },
  // Real photo behind the floating booking form (Booking / Final CTA).
  ctaBg: "/assets/cta-bg.jpg",

  masterPlanImage: "/assets/master-plan.jpg",
  // Two stacked photos in the Company section (site/team photography).
  companyImages: ["/assets/company.jpg", "/assets/company-2.jpg"],

  gallery: [
    {
      src: "/assets/gallery/gallery-1.jpg",
      alt: "Road and plots at Aangina City Purbachal",
    },
    {
      src: "/assets/gallery/gallery-2.jpg",
      alt: "Aangina City Purbachal team at an exhibition event",
    },
    {
      src: "/assets/gallery/gallery-3.jpg",
      alt: "Aangina City Purbachal team in a quality management meeting",
    },
    {
      src: "/assets/gallery/gallery-4.jpg",
      alt: "Aangina City Purbachal booking handover",
    },
  ],

  phones: ["+8801335156555", "+8801335156560"],
  whatsapp: "8801335156555",
  email: "info@aanginacity.com",
  website: "https://www.aanginacity.com",
  social: {
    facebook: "https://www.facebook.com/p/AAngina-City-Purbachal-61579401410735/",
    instagram: "https://www.instagram.com/aanginacity/",
  },
  // Real location map graphic (shown in the Project section) and the
  // actual Google Maps pin for "AAngina City Purbachal" (resolved from the
  // client's share link: 23.888887, 90.6119372), embedded live in Contact
  // and linked out to the real Google Maps app from both places.
  mapImage: "/assets/location-map.jpg",
  mapUrl: "https://maps.app.goo.gl/y3LRBW2Rfytg6Y327",
  mapEmbedUrl: "https://www.google.com/maps?q=23.888887,90.6119372&z=15&output=embed",

  addresses: {
    corporate: "House 24, Road 9/B, Nikunja 1, Dhaka 1229",
    site: "180 Ft Sahid Bulu Master Road, Purbachal, Dhaka 1460",
  },

  credit: {
    label: "Powered by BrandDebug",
    url: "https://branddebug.com/",
  },
} as const;

export type SiteConfig = typeof siteConfig;
