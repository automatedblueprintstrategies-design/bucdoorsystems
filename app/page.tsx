"use client";

import { useState, useRef, useEffect } from "react";
import { Phone, Facebook, Instagram } from "lucide-react";

// TikTok icon (not in lucide)
const TikTokIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.67a8.18 8.18 0 0 0 4.79 1.53V6.75a4.85 4.85 0 0 1-1.02-.06z" />
  </svg>
);

// Yelp icon (not in lucide)
const YelpIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm-1.5 14.5c-.2.867-1.133 1.133-1.733.6l-2.4-2c-.6-.533-.4-1.467.333-1.733l2.933-.933c.733-.2 1.467.333 1.467 1.133v2.933zm.6-5.533L8.167 9.9c-.6-.533-.467-1.533.267-1.8l3.066-1c.8-.267 1.6.333 1.534 1.2l-.2 3.133c-.067.8-.934 1.2-1.734.534zm2.4 6.266c0 .867-.867 1.467-1.667 1.134l-.933-.4V15l2.6.267v1.966zm3.6-2.866c-.267.8-1.2 1.133-1.867.6l-2.333-1.8V11l3.533 1.2c.8.267 1.067 1.267.667 2.167zm-1.8-6.4L12.367 9.5V7l3 .4c.867.133 1.267 1.133.8 1.867l-.867 1.6z" />
  </svg>
);

const socialLinks = [
  { label: "Facebook",  Icon: Facebook,   href: siteConfig.social.facebook },
  { label: "Instagram", Icon: Instagram,  href: siteConfig.social.instagram },
  { label: "TikTok",    Icon: TikTokIcon, href: siteConfig.social.tiktok },
  { label: "Yelp",      Icon: YelpIcon,   href: siteConfig.social.yelp },
].filter(s => s.href);
import { siteConfig } from "@/lib/config";

export default function ContractorTemplate() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);
  const contactRef = useRef<HTMLElement>(null);

  // Hide floating call button when contact section is in view
  useEffect(() => {
    const el = contactRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setContactVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);


  // Safe headline split — guard against highlight word not found in headline
  const { headline, headlineHighlight } = siteConfig.hero;
  const parts = headline.split(headlineHighlight);
  const beforeHighlight = parts[0] ?? headline;
  const afterHighlight = parts[1] ?? "";

  return (
    <main className="min-h-screen bg-white text-gray-900">

      {/* ===== Sticky Nav ===== */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/70 border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 shrink-0">
            <img src="/bucdoorsystems-logo.png" alt={siteConfig.name} className="h-20 w-auto" />
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm">
            {siteConfig.navLinks.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-brand-primary transition-colors">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {/* Social icons — desktop only */}
            <div className="hidden md:flex items-center gap-2">
              {socialLinks.map(({ label, Icon, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="h-8 w-8 rounded-full flex items-center justify-center text-gray-500 hover:text-brand-primary hover:bg-gray-100 transition-colors">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>

            {/* Call button — short label on mobile, full phone on desktop */}
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-brand-primary px-4 py-2 text-white text-sm font-semibold shadow-sm hover:opacity-90 transition"
            >
              <Phone className="h-4 w-4 shrink-0" />
              <span className="md:hidden">Call Now</span>
              <span className="hidden md:inline">{siteConfig.phone}</span>
            </a>

            {/* Hamburger toggle — mobile only */}
            <button
              className="md:hidden p-2 rounded-md hover:bg-gray-100 transition"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile nav drawer */}
        {menuOpen && (
          <nav className="md:hidden border-t border-slate-200 bg-white shadow-md">
            {siteConfig.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block px-6 py-4 text-sm font-medium hover:bg-gray-50 hover:text-brand-primary transition-colors border-b border-slate-100 last:border-0"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* ===== Hero ===== */}
      <section
        className="relative bg-gray-800 bg-cover bg-center text-white"
        style={{ backgroundImage: `url('${siteConfig.hero.bgImage}')` }}
        aria-label="Hero"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/30" />
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-28 md:py-40 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 ring-1 ring-white/20 px-4 py-1.5 text-sm backdrop-blur">
            <svg width="16" height="16" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2L2 7l10 5l10-5zm0 7l10-5v6l-10 5L2 10V5zM2 17l10 5l10-5v-6l-10 5L2 11z"/></svg>
            {siteConfig.hero.badgeText}
          </span>

          <h1 className="mt-6 text-4xl md:text-6xl font-extrabold tracking-tight drop-shadow-lg">
            {beforeHighlight}
            <span className="text-brand-accent">{headlineHighlight}</span>
            {afterHighlight}
          </h1>
          <p className="mx-auto mt-4 md:mt-6 max-w-2xl text-base md:text-xl text-gray-200">
            {siteConfig.hero.subheadline}
          </p>

          {/* Buttons — stack on mobile, side-by-side on sm+ */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={siteConfig.hero.primaryCTA.href}
              className="w-full sm:w-auto rounded-full bg-brand-primary px-8 py-3 text-lg font-semibold text-white shadow-lg hover:opacity-90 hover:scale-[1.02] transition text-center"
            >
              {siteConfig.hero.primaryCTA.label}
            </a>
            <a
              href={siteConfig.hero.secondaryCTA.href}
              className="w-full sm:w-auto rounded-full bg-white/10 ring-1 ring-white/30 px-8 py-3 text-lg font-semibold text-white hover:bg-white/15 transition text-center"
            >
              {siteConfig.hero.secondaryCTA.label}
            </a>
          </div>

          {/* Trust Bar */}
          <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-3 max-w-3xl mx-auto">
            {siteConfig.hero.trustBadges.map((badge, k) => (
              <div key={k} className="flex items-center justify-center gap-3 rounded-xl bg-white/10 ring-1 ring-white/20 px-4 py-3 backdrop-blur-sm">
                <LicenseIcon className="h-5 w-5 text-brand-accent shrink-0" />
                <span className="text-sm">{badge.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Services ===== */}
      <section id="services" className="py-20 px-6" aria-label="Services">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold">{siteConfig.servicesHeading}</h2>
          <p className="mt-3 text-gray-600">{siteConfig.servicesSubheading}</p>

          {/* justify-items-center handles odd card counts gracefully */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3 justify-items-center">
            {siteConfig.services.map((s, i) => (
              <article
                key={i}
                className="group w-full overflow-hidden rounded-2xl border shadow-sm hover:shadow-lg transition"
              >
                <div
                  className="h-40 bg-gray-200 bg-center bg-cover group-hover:scale-105 transition-transform"
                  style={{ backgroundImage: `url('${s.img}')` }}
                  aria-hidden="true"
                />
                <div className="p-6 text-left">
                  <h3 className="text-lg font-semibold text-brand-primary">{s.title}</h3>
                  <p className="mt-2 text-gray-600">{s.desc}</p>
                  <a href="#contact" className="mt-4 inline-flex items-center text-brand-primary font-semibold">
                    Get a quote <ArrowRightIcon className="ml-1 h-4 w-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== About ===== */}
      <section id="about" className="py-20 bg-gray-50" aria-label="About">
        <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-12 items-center">
          <img
            src={siteConfig.about.image}
            alt={siteConfig.about.imageAlt}
            className="w-full rounded-2xl shadow-md"
          />
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">{siteConfig.about.heading}</h2>
            <p className="mt-4 text-gray-600">{siteConfig.about.body}</p>

            <dl className="mt-6 grid grid-cols-2 gap-4">
              {siteConfig.stats.map((stat, i) => (
                <div key={i} className="rounded-xl border p-4">
                  <dt className="text-sm text-gray-500">{stat.label}</dt>
                  <dd className="text-2xl font-bold truncate">{stat.value}</dd>
                </div>
              ))}
            </dl>

            <a
              href="#contact"
              className="mt-6 inline-flex items-center rounded-full bg-brand-primary px-6 py-3 text-white font-semibold hover:opacity-90 transition"
            >
              {siteConfig.about.ctaLabel}
            </a>
          </div>
        </div>
      </section>

      {/* ===== Process ===== */}
      <section className="py-20 px-6" aria-label="Our Process">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center">{siteConfig.processHeading}</h2>
          {/* sm:grid-cols-2 gives tablets a 2-column layout */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-4">
            {siteConfig.processSteps.map((s) => (
              <div key={s.n} className="rounded-2xl border p-6 shadow-sm">
                {/* Use brand color tokens instead of hardcoded sky-* */}
                <div className="h-10 w-10 rounded-full bg-brand-accent/10 text-brand-accent flex items-center justify-center font-bold shrink-0">
                  {s.n}
                </div>
                <h3 className="mt-4 font-semibold">{s.title}</h3>
                <p className="mt-2 text-gray-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ===== Reviews ===== */}
      <section id="testimonials" className="py-20 bg-gray-50" aria-label="Reviews">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center">What Our Clients Say</h2>
          <p className="mt-3 text-center text-gray-500">Real reviews from real customers</p>
        </div>
        <iframe
          src="/reviews.html"
          className="w-full border-0 mt-6"
          style={{ height: "420px" }}
          title="Customer Reviews"
          loading="lazy"
        />
      </section>

      {/* ===== FAQ ===== */}
      <section id="faq" className="py-20 px-6" aria-label="FAQ">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center">{siteConfig.faqHeading}</h2>
          <div className="mt-8 divide-y rounded-2xl border">
            {siteConfig.faq.map((f, i) => (
              <details key={i} className="group open:bg-gray-50">
                <summary className="cursor-pointer list-none p-5 font-semibold flex items-center justify-between gap-4">
                  <span>{f.q}</span>
                  <span className="text-gray-400 shrink-0 group-open:rotate-180 transition-transform">⌄</span>
                </summary>
                <div className="px-5 pb-5 text-gray-600 leading-relaxed">{f.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Service Areas ===== */}
      <section className="py-20 px-6 bg-gray-50" aria-label="Service Areas">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center">Service Areas</h2>
          <p className="mt-3 text-center text-gray-500 max-w-xl mx-auto">
            Proudly serving communities across Southern California — Inland Empire, Orange County, and beyond.
          </p>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-3">
            {siteConfig.serviceAreas.map((city) => (
              <div key={city} className="flex items-center gap-2 text-sm text-gray-700">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-primary shrink-0" />
                {city}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Contact ===== */}
      <section
        id="contact"
        ref={contactRef}
        className="py-24 bg-gray-900 text-white text-center"
        aria-label="Contact"
      >
        <div className="mx-auto max-w-2xl px-6">
          <h2 className="text-3xl md:text-4xl font-extrabold">{siteConfig.cta.heading}</h2>
          <p className="mt-3 text-gray-400">{siteConfig.cta.subheading}</p>
          <div className="mt-8 flex justify-center">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-3 rounded-full bg-brand-primary px-10 py-4 text-xl font-bold text-white hover:opacity-90 transition"
            >
              <Phone className="h-6 w-6" />
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="bg-white text-black">
        {/* sm:grid-cols-2 gives tablets a 2-column layout */}
        <div className="mx-auto max-w-6xl px-6 py-12 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <img src="/bucdoorsystems-logo.png" alt={siteConfig.name} className="h-24 w-auto" />
            </div>
            <p className="mt-3 text-sm text-black">{siteConfig.footerTagline}</p>
            <div className="mt-4 flex items-center gap-3">
              {socialLinks.map(({ label, Icon, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="h-9 w-9 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-brand-primary hover:text-white transition-colors">
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-white">Contact</h3>
            <p className="mt-2 text-sm">{siteConfig.address.display}</p>
            {siteConfig.hours.map((h, i) => (
              <p key={i} className="text-sm">{h.days}: {h.time}</p>
            ))}
            <a href={siteConfig.phoneHref} className="mt-2 inline-block text-brand-accent hover:underline">
              {siteConfig.phone}
            </a>
          </div>
          <div className="sm:col-span-2 md:col-span-1">
            <h3 className="font-semibold text-white">Quick Links</h3>
            <ul className="mt-2 space-y-1 text-sm">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:underline">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Google Maps embed — responsive height regardless of hardcoded height in embed code */}
        {siteConfig.googleMapsEmbed && (
          <div
            className="border-t border-gray-800 w-full [&_iframe]:w-full [&_iframe]:block [&_iframe]:h-56 md:[&_iframe]:h-72"
            dangerouslySetInnerHTML={{ __html: siteConfig.googleMapsEmbed }}
          />
        )}

        <div className="border-t border-gray-800 py-6 text-center text-xs text-gray-500 px-4">
          © {new Date().getFullYear()} {siteConfig.copyrightName}. All rights reserved.
        </div>
      </footer>

      {/* ===== LocalBusiness JSON-LD ===== */}
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": siteConfig.schema.type,
            name: siteConfig.legalName,
            image: siteConfig.schema.image,
            telephone: siteConfig.phoneHref.replace("tel:", ""),
            address: {
              "@type": "PostalAddress",
              streetAddress: siteConfig.address.street,
              addressLocality: siteConfig.address.city,
              addressRegion: siteConfig.address.state,
              postalCode: siteConfig.address.zip,
              addressCountry: "US",
            },
            url: siteConfig.url,
            areaServed: siteConfig.schema.areaServed,
            openingHours: siteConfig.openingHours,
            priceRange: siteConfig.schema.priceRange,
            sameAs: [
              siteConfig.social.facebook,
              siteConfig.social.instagram,
              siteConfig.social.yelp,
              siteConfig.social.tiktok,
            ].filter(Boolean),
          }),
        }}
      />

      {/* ===== Technical Librarian Chat Widget (archived — re-enable by uncommenting) ===== */}
      {/* <TechnicalLibrarianWidget /> */}


      {/* ===== Mobile click-to-call (fixed, fades out when contact section is visible) ===== */}
      <a
        href={siteConfig.phoneHref}
        className={`fixed bottom-6 right-6 z-50 md:hidden flex items-center gap-2 rounded-full bg-brand-primary px-5 py-3 text-white font-semibold shadow-xl transition-opacity duration-200 ${
          contactVisible ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
        aria-label={`Call ${siteConfig.name}`}
        aria-hidden={contactVisible}
      >
        <Phone className="h-4 w-4 shrink-0" />
        Call Now
      </a>
    </main>
  );
}

/* ===== Tiny inline icons (no deps) ===== */
function LicenseIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M7 2h10a2 2 0 0 1 2 2v16l-7-3l-7 3V4a2 2 0 0 1 2-2z" />
    </svg>
  );
}
function ArrowRightIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" {...props}>
      <path d="M12.293 4.293L17 9l-4.707 4.707-1.414-1.414L13.172 10H3v-2h10.172l-3.293-3.293z" />
    </svg>
  );
}

function TechnicalLibrarianWidget() {
  const [phase, setPhase] = useState<"hidden" | "card" | "pill" | "open">("hidden");
  const [messages, setMessages] = useState<{ role: "user" | "bot"; text: string; source?: string; caveat?: string }[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // After 3s show card, after 9s collapse to pill
  useEffect(() => {
    const t1 = setTimeout(() => setPhase(p => p === "hidden" ? "card" : p), 3000);
    const t2 = setTimeout(() => setPhase(p => p === "card" ? "pill" : p), 9000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  function openChat() {
    setPhase("open");
    if (messages.length === 0) {
      setMessages([{ role: "bot", text: "Hello! Ask me about any part number, specification, or compatibility question from the product catalog." }]);
    }
    setTimeout(() => inputRef.current?.focus(), 150);
  }

  async function send() {
    const q = input.trim();
    if (!q || loading) return;
    setInput("");
    setMessages(m => [...m, { role: "user", text: q }]);
    setLoading(true);
    try {
      const res = await fetch("https://technical-librarian.automatedblueprintstrategies.workers.dev/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q, tenant_id: "tenant_apex_001" }),
      });
      const data = await res.json();
      setMessages(m => [...m, { role: "bot", text: data.answer, source: data.source, caveat: data.caveat }]);
    } catch {
      setMessages(m => [...m, { role: "bot", text: "Connection error. Please try again." }]);
    } finally {
      setLoading(false);
    }
  }

  const pos = "fixed bottom-6 left-6 md:left-auto md:right-6 z-[60]";

  return (
    <>
      <style>{`
        @keyframes tl-rise {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
        .tl-rise { animation: tl-rise 0.35s ease-out forwards; }
      `}</style>

      {/* ── Chat panel: full screen mobile, floating desktop ── */}
      {phase === "open" && (
        <div className="fixed inset-0 md:inset-auto md:bottom-24 md:right-6 z-[60] flex flex-col md:w-96 md:max-h-[560px] md:rounded-2xl shadow-2xl bg-white overflow-hidden border tl-rise">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-gray-900 text-white shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-lg">🔧</span>
              <div>
                <p className="font-semibold text-sm leading-tight">Product Assistant</p>
                <p className="text-[10px] text-gray-400 leading-tight">Answers from the live catalog</p>
              </div>
            </div>
            <button
              onClick={() => setPhase("pill")}
              className="opacity-60 hover:opacity-100 text-xl leading-none p-1 transition-opacity"
              aria-label="Close"
            >✕</button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-xl px-3 py-2 text-sm leading-relaxed ${
                  m.role === "user"
                    ? "self-end bg-gray-900 text-white rounded-br-sm"
                    : "self-start bg-gray-100 text-gray-900 rounded-bl-sm"
                }`}
              >
                <p>{m.text}</p>
                {m.source && <p className="mt-1 text-[10px] text-gray-400 font-mono break-all">📄 {m.source}</p>}
                {m.caveat && <p className="mt-1 text-[11px] text-yellow-600 italic">⚠ {m.caveat}</p>}
              </div>
            ))}
            {loading && (
              <div className="self-start bg-gray-100 rounded-xl rounded-bl-sm px-3 py-2">
                <span className="flex gap-1 items-center h-5">
                  {[0, 1, 2].map(i => (
                    <span key={i} className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                  ))}
                </span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="flex gap-2 p-3 border-t bg-gray-50 shrink-0">
            <input
              ref={inputRef}
              className="flex-1 rounded-lg border px-3 py-2 text-sm outline-none focus:border-gray-900 transition-colors"
              placeholder="Ask about a part number..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && send()}
              disabled={loading}
            />
            <button
              onClick={send}
              disabled={loading}
              className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-40 transition-opacity"
            >
              Send
            </button>
          </div>
        </div>
      )}

      {/* ── Intro card (shows after 3s) ── */}
      {phase === "card" && (
        <div className={`${pos} tl-rise`}>
          <div className="relative bg-white rounded-2xl shadow-2xl border p-4 w-72">
            <button
              onClick={() => setPhase("pill")}
              className="absolute top-2 right-2 text-gray-300 hover:text-gray-500 transition-colors p-1 leading-none"
              aria-label="Dismiss"
            >✕</button>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 rounded-full bg-gray-900 flex items-center justify-center text-xl shrink-0">🔧</div>
              <div>
                <p className="font-semibold text-sm text-gray-900">Have a question?</p>
                <p className="text-xs text-gray-500">Ask our AI product assistant</p>
              </div>
            </div>
            <button
              onClick={openChat}
              className="w-full rounded-xl bg-gray-900 text-white py-2.5 text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Ask About Parts →
            </button>
          </div>
        </div>
      )}

      {/* ── Animated pill (after card dismisses) ── */}
      {phase === "pill" && (
        <div className={`${pos} tl-rise`}>
          <div className="relative">
            {/* Pulse ring */}
            <span className="absolute -inset-1 rounded-full bg-gray-900 opacity-20 animate-ping" />
            <button
              onClick={openChat}
              className="relative flex items-center gap-2 rounded-full bg-gray-900 text-white pl-4 pr-5 py-3 text-sm font-semibold shadow-xl hover:opacity-90 hover:scale-105 transition-transform"
            >
              <span className="text-base">🔧</span>
              Ask About Parts
            </button>
          </div>
        </div>
      )}
    </>
  );
}
