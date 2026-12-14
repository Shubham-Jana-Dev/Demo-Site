/**
 * ============================================================================
 *  COMPANY & DEMO LINKS CONFIGURATION
 *  ----------------------------------------------------------------------------
 *  Edit ONLY this file to customize your company branding and default demos.
 *  You can also add/edit demos and save Software User IDs & Passwords
 *  directly in the web UI (saved in your browser and exportable back here).
 * ============================================================================
 */

export const SITE_CONFIG = {
  company: {
    name: "Your Company",
    shortMark: "YC",
    tagline: "Client Demo Showcase",
    heroBadge: "Live Client Showcase",
    heroTitle: "Websites & software built to perform. Explore our live demos.",
    heroSubtitle:
      "A curated collection of live websites and interactive software demos prepared for client walkthroughs, with saved demo credentials where needed.",
    email: "hello@yourcompany.com",
    phone: "+1 (555) 010-2040",
    // Optional: set to "" to hide WhatsApp button
    whatsappUrl: "",
    location: "Remote · Worldwide",
    ctaHeading: "Ready to build something tailored for your brand?",
    ctaSubtext:
      "Pick any website or software demo above as a starting point, or get in touch to schedule a live walkthrough with our team.",
    ctaButtonText: "Request a Walkthrough"
  },

  /**
   * Default demo links.
   *
   * Fields:
   * - id           (string, required)  Unique URL-safe slug (e.g. "fintech-app")
   * - type         (string, required)  "website" | "software"
   *                                    ("software" supports saved User ID & Password; "website" does not require them)
   * - title        (string, required)  Project or demo title
   * - category     (string, required)  Used for filter pills (e.g. "E-Commerce", "SaaS & Dashboards")
   * - status       (string, required)  "Live Demo" | "Staging" | "Concept"
   * - url          (string, required)  Full https:// link to the demo
   * - description  (string, required)  1-2 sentence overview for the client
   * - tags         (string[], optional) Tech stack or key features (max 3-4 recommended)
   * - featured     (boolean, optional) Shows a "Featured" highlight badge
   * - previewImage (string, optional)  Path or URL to a screenshot (e.g. "/assets/demo1.png")
   * - accent       (string, optional)  Hex color for the browser preview header
   * - credentials  (object, optional)  Required/used for "software" only:
   *                                    { userId: "...", password: "...", note: "..." }
   */
  demos: [
    {
      id: "velora-commerce",
      type: "website",
      title: "Velora Luxury Retail",
      category: "E-Commerce",
      status: "Live Demo",
      url: "https://example.com/velora-demo",
      description:
        "High-conversion storefront with instant collection filtering, slide-out cart drawer, and mobile-first product pages.",
      tags: ["Storefront", "Responsive", "Fast Checkout"],
      featured: true,
      previewImage: "",
      accent: "#38bdf8",
      credentials: null
    },
    {
      id: "pulse-fintech",
      type: "software",
      title: "Pulse Analytics Portal",
      category: "SaaS & Dashboards",
      status: "Live Demo",
      url: "https://example.com/pulse-demo",
      description:
        "B2B financial software featuring real-time KPI cards, multi-currency reporting, and role-based team views.",
      tags: ["Web Software", "Dark UI", "Data Viz"],
      featured: true,
      previewImage: "",
      accent: "#818cf8",
      credentials: {
        userId: "demo@pulse.example",
        password: "DemoUser2026!",
        note: "Read-only client walkthrough account."
      }
    },
    {
      id: "atelier-realty",
      type: "website",
      title: "Atelier Architecture & Realty",
      category: "Real Estate",
      status: "Live Demo",
      url: "https://example.com/atelier-demo",
      description:
        "Editorial property showcase website with interactive floor-plan tabs, neighborhood highlights, and private viewing inquiry flow.",
      tags: ["Editorial", "Lead Capture", "Gallery"],
      featured: false,
      previewImage: "",
      accent: "#34d399",
      credentials: null
    },
    {
      id: "medcare-clinic",
      type: "software",
      title: "MedCare Clinic Management",
      category: "Healthcare",
      status: "Staging",
      url: "https://example.com/medcare-demo",
      description:
        "Patient scheduling and clinic operations software with doctor directory, queue status, and appointment management.",
      tags: ["Booking Software", "Admin Portal", "Healthcare"],
      featured: false,
      previewImage: "",
      accent: "#2dd4bf",
      credentials: {
        userId: "staff.demo",
        password: "ClinicDemo#24",
        note: "Receptionist demo role."
      }
    },
    {
      id: "kairo-hospitality",
      type: "website",
      title: "Kairo Boutique Hotel",
      category: "Hospitality",
      status: "Live Demo",
      url: "https://example.com/kairo-demo",
      description:
        "Immersive hospitality website highlighting suite availability, dining menus, and direct reservation triggers.",
      tags: ["Hospitality", "Interactive", "Multilingual"],
      featured: false,
      previewImage: "",
      accent: "#fbbf24",
      credentials: null
    },
    {
      id: "nexus-ai-landing",
      type: "website",
      title: "Nexus AI Product Launch",
      category: "SaaS & Dashboards",
      status: "Concept",
      url: "https://example.com/nexus-demo",
      description:
        "Modern product marketing website with interactive pricing toggle, security compliance section, and waitlist capture.",
      tags: ["Landing Page", "Pricing UI", "Animations"],
      featured: false,
      previewImage: "",
      accent: "#a78bfa",
      credentials: null
    }
  ]
};
