/**
 * ============================================
 * PORTFOLIO TEMPLATE - EDITABLE CONFIGURATION
 * ============================================
 * Edit this file to customize the portfolio for your client.
 * All text, links, and image paths are centralized here.
 */

const CONFIG = {
  // --- HERO SECTION ---
  hero: {
    headline: "Capturing Moments",
    name: "Hind Alqassim",
    tagline: "Fine art & portrait photography that tells your story",
    ctaText: "View My Work",
    ctaHref: "#portfolio"
  },

  // --- ABOUT SECTION ---
  about: {
    image: "images/profile.jpg",
    imageAlt: "Portrait of the photographer",
    bio: "With over a decade of experience, I specialize in creating timeless images that blend artistic vision with authentic storytelling. Based in the Pacific Northwest, I work with clients worldwide to capture life's most precious moments—from intimate weddings to editorial portraits.",
    highlightText: "Every photograph is a love letter to a moment that will never happen again."
  },

  // --- PORTFOLIO GALLERY ---
  // Replace image paths with your own. Use images/ folder or external URLs.
  portfolio: {
    categories: ["All", "Portraits", "Weddings", "Editorial"],
    items: [
      { src: "images/gallery/01.jpg", alt: "Portrait in golden light", category: "portraits" },
      { src: "images/gallery/02.jpg", alt: "Wedding ceremony", category: "weddings" },
      { src: "images/gallery/03.jpg", alt: "Editorial fashion", category: "editorial" },
      { src: "images/gallery/04.jpg", alt: "Couple portrait", category: "portraits" },
      { src: "images/gallery/05.jpg", alt: "Reception details", category: "weddings" },
      { src: "images/gallery/06.jpg", alt: "Magazine cover", category: "editorial" }
    ]
  },

  // --- SERVICES ---
  services: [
    {
      icon: "portrait",
      title: "Portrait Sessions",
      description: "Personal and professional portraits that capture your authentic self. Ideal for headshots, family sessions, and milestone moments."
    },
    {
      icon: "wedding",
      title: "Wedding & Events",
      description: "Full-day coverage of your wedding with a blend of candid moments and beautifully directed shots. Every detail, every emotion preserved."
    },
    {
      icon: "editorial",
      title: "Editorial & Brand",
      description: "Commercial and editorial photography for brands, publications, and creative campaigns. Visual storytelling that elevates your brand."
    }
  ],

  // --- CONTACT ---
  contact: {
    email: "hello@hind.com",
    tagline: "Let's create something beautiful together.",
    socialLinks: [
      { platform: "Instagram", url: "https://instagram.com", icon: "instagram" },
      { platform: "Pinterest", url: "https://pinterest.com", icon: "pinterest" },
      { platform: "Behance", url: "https://behance.net", icon: "behance" }
    ]
  },

  // --- SITE META (for <head>) ---
  meta: {
    title: "Hind Alqassim | Fine Art Photographer",
    description: "Professional fine art and portrait photography. Weddings, portraits, and editorial work.",
    favicon: "images/favicon.ico"
  }
};
