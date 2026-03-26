// ============================================================
// SITE CONFIG — the only file you need to edit for a new client
// ============================================================
// Fill out every field below, swap images in /public, change the
// domain, and the entire site updates automatically.

export const siteConfig = {
  // ── Business Identity ──────────────────────────────────────
  name: "Buc Door Systems",
  legalName: "Buc Door Systems",
  tagline: "Elevate Your Entryway",
  description:
    "Orange County's trusted garage door experts. Licensed and insured. Specializing in installation, repair, and maintenance — available 24/7 for emergencies.",
  url: "https://bucdoorsystems.com",

  // ── Contact ────────────────────────────────────────────────
  phone: "(714) 512-5110",
  phoneHref: "tel:+17145125110",
  email: "brent@bucdoorsystems.com",

  // ── Address ────────────────────────────────────────────────
  address: {
    street: "",
    city: "Orange County",
    state: "CA",
    zip: "",
    display: "Orange County, CA",
  },

  // ── Hours ──────────────────────────────────────────────────
  hours: [{ days: "24/7", time: "Emergency Service Available" }],
  // Schema.org format used in JSON-LD
  openingHours: "Mo-Su 00:00-23:59",

  // ── Social ─────────────────────────────────────────────────
  // Leave as "" to omit from schema sameAs array
  social: {
    facebook: "",
    instagram: "",
    yelp: "",
    tiktok: "",
  },

  // ── Navigation ─────────────────────────────────────────────
  navLinks: [
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Reviews", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
  ],

  // ── Hero Section ───────────────────────────────────────────
  hero: {
    // The word in headlineHighlight will be colored with the accent color
    headline: "Open The Door To Quality",
    headlineHighlight: "Quality",
    subheadline:
      "Orange County's trusted garage door experts. Specializing in installation, repair, and maintenance — available 24/7 for emergencies.",
    badgeText: "Licensed • Insured • Free Estimates",
    primaryCTA: { label: "Get a Free Quote", href: "#contact" },
    secondaryCTA: { label: "Our Services", href: "#services" },
    trustBadges: [
      { text: "Licensed & Insured" },
      { text: "24/7 Emergency Service" },
      { text: "Free Estimates" },
    ],
    bgImage: "/garage-door-repair.jpg",
  },

  // ── Services ───────────────────────────────────────────────
  // Swap images in /public and update titles/descriptions for each niche
  servicesHeading: "Garage Door Services",
  servicesSubheading: "Expert garage door repair, installation, and maintenance — done right the first time.",
  services: [
    {
      title: "24/7 Emergency Service",
      desc: "Garage door won't open or close? We're available around the clock to secure your home and make emergency repairs fast.",
      img: "/garage-door-broken.jpg",
    },
    {
      title: "Full Garage Door Installation",
      desc: "Complete garage door system installations with $100 off new installs. We handle everything from consultation to completion.",
      img: "/sliding-door-install.png",
    },
    {
      title: "Broken Spring Repair",
      desc: "Torsion spring repair, adjustments, and system conversions. Springs are the most common failure point — we fix them right.",
      img: "/spring-repair.png",
    },
    {
      title: "Cable Repair",
      desc: "Installation, adjustment, cable drum maintenance, and repairs to keep your door lifting safely and smoothly.",
      img: "/cable-repair.png",
    },
    {
      title: "Motor Repair & Installation",
      desc: "Garage door opener repair and installation, remote/keypad programming, and sensor calibration.",
      img: "/broken-garage-motor.png",
    },
    {
      title: "Roller & Track Repair",
      desc: "Track alignment, roller replacement, off-track door correction, and balance adjustments for smooth operation.",
      img: "/warehouse-roll-door-install.png",
    },
  ],

  // ── About Section ──────────────────────────────────────────
  about: {
    heading: "Your Local Garage Door Experts",
    body: "Buc Door Systems has been serving Orange County, LA County, and the Inland Empire with honest, reliable garage door service. We prioritize exceptional customer care — listening attentively, providing expert advice, and delivering high-quality, tailored service from consultation to completion.",
    image: "/garage-door-broken-residential.jpg",
    imageAlt: "Buc Door Systems technician working on garage door",
    ctaLabel: "Get a Free Quote",
  },
  stats: [
    { label: "Areas Served", value: "OC & Beyond" },
    { label: "Doors Repaired", value: "500+" },
    { label: "Average Rating", value: "5/5" },
    { label: "Response Time", value: "Same Day" },
  ],

  // ── Process Section ────────────────────────────────────────
  processHeading: "How It Works",
  processSteps: [
    { n: 1, title: "Call or Text", desc: "Call (714) 512-5110 or text us to describe your garage door issue." },
    { n: 2, title: "Get a Free Quote", desc: "We give you an honest, upfront price — no hidden fees or surprises." },
    { n: 3, title: "We Show Up", desc: "Our certified technician arrives on time and ready to work." },
    { n: 4, title: "Problem Solved", desc: "Your garage door is repaired or installed to your satisfaction, guaranteed." },
  ],

  // ── Testimonials ───────────────────────────────────────────
  testimonialsHeading: "What Our Clients Say",
  testimonials: [
    { name: "Google Reviewer", text: "My garage door spring snapped on a Sunday morning and Buc Door Systems had a tech out within the hour. Fixed fast, priced fairly, and no upselling. Exactly what you want in an emergency." },
    { name: "Google Reviewer", text: "Had a full door replacement done and couldn't be happier. The install was clean, the new door looks great, and they walked me through everything. Took the $100 off deal too — highly recommend." },
    { name: "Google Reviewer", text: "Called late on a weeknight when my door wouldn't close and my garage was wide open. They came out the same night and had it fixed in under an hour. Lifesavers." },
    { name: "Google Reviewer", text: "Buc Door Systems has serviced our door twice now — once for a broken cable and once for a tune-up. Both times: on time, honest about what was needed, and reasonably priced. Won't use anyone else." },
  ],

  // ── Google Reviews Embed ───────────────────────────────────
  // Paste the full iframe or script embed from your reviews widget provider.
  // Leave as "" to hide this section entirely.
  googleReviewsEmbed: "",

  // ── FAQ ────────────────────────────────────────────────────
  faqHeading: "FAQ",
  faq: [
    {
      q: "What areas do you serve?",
      a: "We serve Orange County, LA County, and the Inland Empire. Call (714) 512-5110 to confirm your location.",
    },
    {
      q: "Do you offer emergency service?",
      a: "Yes — we're available 24/7 for emergency garage door repairs. Call (714) 512-5110 any time, day or night.",
    },
    {
      q: "How do I get a free estimate?",
      a: "Call or text (714) 512-5110. We'll provide a free, honest quote with no obligation.",
    },
    {
      q: "What types of garage doors do you work on?",
      a: "All makes and models — residential and commercial. Springs, cables, motors, rollers, tracks, and full door replacements.",
    },
  ],

  // ── Contact Form ───────────────────────────────────────────
  // Get your free access key at https://web3forms.com
  web3formsKey: "YOUR_WEB3FORMS_ACCESS_KEY",
  // Get your site key at https://www.cloudflare.com/products/turnstile/
  turnstilesiteKey: "YOUR_CLOUDFLARE_TURNSTILE_SITE_KEY",

  // ── CTA / Contact Section Copy ─────────────────────────────
  cta: {
    heading: "Ready to Fix Your Garage Door?",
    subheading: "Call us now for a free estimate. 24/7 emergency service available.",
  },

  // ── Footer ─────────────────────────────────────────────────
  footerTagline: "Elevate Your Entryway",
  copyrightName: "Buc Door Systems",

  // ── Service Areas ──────────────────────────────────────────
  serviceAreas: [
    // Orange County
    "Anaheim", "Irvine", "Santa Ana", "Huntington Beach", "Costa Mesa",
    "Newport Beach", "Fullerton", "Garden Grove", "Orange", "Tustin",
    "Brea", "Buena Park", "Laguna Beach", "Laguna Niguel", "Dana Point",
    "San Juan Capistrano", "Yorba Linda", "Placentia", "Mission Viejo", "Lake Forest",
    "Aliso Viejo", "Rancho Santa Margarita", "San Clemente", "Seal Beach", "Westminster",
    "Fountain Valley",
    // LA County
    "Long Beach", "Cerritos", "Norwalk", "Downey", "Whittier",
    "La Habra", "Diamond Bar", "Pomona", "West Covina", "Covina", "La Puente",
    // Inland Empire
    "Ontario", "Chino", "Chino Hills", "Rancho Cucamonga", "Fontana", "Corona", "Riverside",
  ],

  // ── Google Maps Embed ──────────────────────────────────────
  // Paste the full iframe embed code from Google Maps → Share → Embed a map.
  // Leave as "" to hide the map from the footer.
  googleMapsEmbed: `<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d424426.68!2d-117.6508!3d33.8753!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80dcdec6b8fc9f51%3A0x5e3498c7b924f8d7!2sOrange%20County%2C%20CA!5e0!3m2!1sen!2sus!4v1711234567890!5m2!1sen!2sus" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`,

  // ── Schema.org / JSON-LD ───────────────────────────────────
  // See https://schema.org/LocalBusiness for valid @type values.
  // Common: "LocalBusiness", "RoofingContractor", "Plumber", "Electrician", "HomeAndConstructionBusiness"
  schema: {
    type: "HomeAndConstructionBusiness",
    priceRange: "$$",
    areaServed: "Orange County, LA County, Inland Empire, Southern California",
    image: "/garage-door-repair.jpg",
  },
} as const;

export type SiteConfig = typeof siteConfig;
