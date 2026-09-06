// Single source of truth for assets, links and contact details.
// Swap paths/values here when real photography is supplied by the client,
// see public/assets/README.md for the full list of swappable filenames.

export const siteConfig = {
  name: "Aangina City Purbachal",
  defaultLang: "bn" as const,

  // Square mark, used as a fallback logo and for the favicon/apple-touch-icon.
  logo: "/assets/icon-square.png",
  // Horizontal transparent logos, real client artwork. Dark-on-transparent
  // for light backgrounds (navbar), white-on-transparent for dark ones
  // (footer). See Logo.tsx.
  logoHorizontal: "/assets/logo-horizontal.png",
  logoHorizontalWhite: "/assets/logo-horizontal-white.png",
  isoBadge: "/assets/iso-9001.png",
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
    poster: "/assets/tour-poster.jpg",
    video: "/assets/tour.mp4",
  },

  masterPlanImage: "/assets/master-plan.jpg",
  // Two stacked photos in the Company section (site/team photography).
  companyImages: ["/assets/company.jpg", "/assets/company-2.jpg"],

  gallery: [
    {
      src: "/assets/gallery/gallery-lifestyle.jpg",
      alt: "Family looking over a premium residential plot at Aangina City Purbachal",
    },
    {
      src: "/assets/gallery/gallery-amenities.jpg",
      alt: "Aangina City Purbachal planned amenities overview",
    },
    {
      src: "/assets/gallery/gallery-location.jpg",
      alt: "Aangina City Purbachal location highlights",
    },
    {
      src: "/assets/gallery/gallery-brand-cover.jpg",
      alt: "Aangina City Purbachal beside the 180-ft 6-lane highway",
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
  mapEmbedUrl: "",

  addresses: {
    corporate: "House 24, Road 9/B, Nikunja 1, Dhaka 1229",
    site: "Aangina City Purbachal, Purbachal, Dhaka",
  },

  credit: {
    label: "Powered by BrandDebug",
    url: "https://branddebug.com/",
  },
} as const;

export type SiteConfig = typeof siteConfig;
