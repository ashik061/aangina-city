// Single source of truth for assets, links and contact details.
// Swap paths/values here when real photography (hero poster, master plan,
// gallery, OG image) is generated — see Aangina_City_Image_Prompts.md.

export const siteConfig = {
  name: "Aangina City Purbachal",
  defaultLang: "bn" as const,

  // Square mark, used as a fallback logo and for the favicon/apple-touch-icon.
  logo: "/assets/icon-square.png",
  // Horizontal, transparent logo for the navbar/footer (over imagery and on
  // deep green). Falls back to the square logo above if this ever goes missing.
  logoHorizontal: "/assets/logo.png",
  logoHorizontalExists: true,
  // No standalone ISO badge artwork yet — Company section renders a
  // text/icon badge instead of an image until one is supplied.
  isoBadge: "",
  ogImage: "/assets/og-image.jpg",

  hero: {
    // No static poster image — the reel is a fully animated promo video
    // (its own on-screen graphics), so it plays inside a bounded showcase
    // card over a brand gradient rather than as a full-bleed background.
    poster: "",
    video: "/assets/hero-reel.mp4",
  },
  tour: {
    poster: "",
    video: "/assets/tour.mp4",
  },

  // No real aerial master-plan artwork yet — component renders a styled
  // placeholder card until this is set.
  masterPlanImage: "",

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
    facebook: "https://www.facebook.com/aanginacity",
  },
  mapEmbedUrl: "",

  addresses: {
    marketing: "Nikunja 01, Dhaka",
    site: "Aangina City Purbachal, Purbachal, Dhaka",
  },
} as const;

export type SiteConfig = typeof siteConfig;
