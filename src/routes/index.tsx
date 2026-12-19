import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Flower2,
  HandHeart,
  Instagram,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Sparkles,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

const instagramUrl = "https://www.instagram.com/vnmsarees/";

const base = import.meta.env.BASE_URL;

const images = {
  hero: `${base}images/vnm-hero.jpg`,
  weaving: `${base}images/vnm-weaving.jpg`,
  rose: `${base}images/vnm-instagram.jpg`,
};

type GalleryItem = { src: string; category: "Mangalgiri" | "Kalamkari"; alt: string };

const galleryItems: GalleryItem[] = Array.from({ length: 42 }, (_, i) => {
  const category = i < 32 ? "Mangalgiri" : "Kalamkari";
  return {
    src: `${base}images/gallery/saree-${String(i + 1).padStart(2, "0")}.jpg`,
    category,
    alt: `${category} handloom saree, photo ${i + 1}`,
  };
});

const galleryFilters = ["All", "Mangalgiri", "Kalamkari"] as const;

const collectionSlides = (name: "mangalgiri" | "kalamkari", alts: string[]) =>
  alts.map((alt, i) => ({ src: `${base}images/collections/${name}-${i + 1}.jpg`, alt }));

const mangalgiriSlides = collectionSlides("mangalgiri", [
  "A woman wearing a deep green Mangalgiri handloom saree with a wide gold zari border",
  "A woman wearing a magenta Mangalgiri handloom saree with a gold border",
  "A woman wearing a dark teal Mangalgiri handloom saree with a gold border",
  "A woman wearing a royal blue Mangalgiri handloom saree with a gold border",
  "A woman wearing a mustard Mangalgiri handloom saree with a red blouse",
  "A woman wearing a golden mustard Mangalgiri handloom saree with a zari border",
  "A woman wearing a royal blue Mangalgiri handloom saree with a printed blouse",
  "A woman wearing a hot pink Mangalgiri handloom saree with tassels",
  "A woman wearing a lime green Mangalgiri handloom saree",
  "A woman wearing a royal blue Mangalgiri handloom saree with a Kalamkari blouse",
  "A woman wearing a red Mangalgiri handloom saree with tassels",
]);

const kalamkariSlides = collectionSlides("kalamkari", [
  "A woman wearing a maroon and cream Kalamkari saree with a peacock motif pallu",
  "A woman wearing a magenta and cream Kalamkari saree with a printed border",
  "A woman wearing a cream Kalamkari saree with a blue peacock pallu",
  "A woman wearing a cream Kalamkari saree with a blue peacock border",
]);

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Collections", href: "#collections" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const values: { icon: LucideIcon; title: string; detail: string }[] = [
  {
    icon: Flower2,
    title: "Authentic handlooms",
    detail: "Traditions carried forward, one thoughtful weave at a time.",
  },
  {
    icon: HandHeart,
    title: "Sourced from local weavers",
    detail: "Chosen with care from the hands and homes behind each drape.",
  },
  {
    icon: Sparkles,
    title: "Tradition meets elegance",
    detail: "Heritage textiles for the way you choose to wear them today.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VNM Sarees | Tradition Woven with Elegance" },
      {
        name: "description",
        content:
          "Discover authentic Mangalgiri and Kalamkari handloom sarees, thoughtfully sourced from local weavers in Machilipatnam, Andhra Pradesh.",
      },
      { property: "og:title", content: "VNM Sarees | Tradition Woven with Elegance" },
      {
        property: "og:description",
        content:
          "Authentic Mangalgiri and Kalamkari handlooms, thoughtfully sourced from local weavers.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const elementRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={elementRef} className={`reveal${isVisible ? " is-visible" : ""} ${className}`}>
      {children}
    </div>
  );
}

function BrandLockup() {
  return (
    <a className="brand-lockup" href="#home" aria-label="VNM Sarees home">
      <span className="brand-monogram">VNM</span>
      <span className="brand-divider" aria-hidden="true" />
      <span className="brand-name-group">
        <span className="brand-name">Sarees</span>
        <span className="brand-caption">HANDLOOM BOUTIQUE</span>
      </span>
    </a>
  );
}

function RotatingImage({
  slides,
  interval = 3000,
}: {
  slides: { src: string; alt: string }[];
  interval?: number;
}) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reached, setReached] = useState(0);
  const touchTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Only mount photos up to one step ahead, so the next slide is loaded before it fades in.
  useEffect(() => setReached((r) => Math.max(r, index)), [index]);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), interval);
    return () => clearInterval(id);
  }, [paused, slides.length, interval]);

  useEffect(() => () => clearTimeout(touchTimer.current), []);

  return (
    <div
      className="rotator"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={() => {
        clearTimeout(touchTimer.current);
        setPaused(true);
      }}
      onTouchEnd={() => {
        clearTimeout(touchTimer.current);
        touchTimer.current = setTimeout(() => setPaused(false), 5000);
      }}
    >
      {slides.slice(0, reached + 2).map((slide, i) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          width={864}
          height={1152}
          className={i === index ? "is-active" : ""}
          aria-hidden={i === index ? undefined : true}
          loading={i === 0 ? "eager" : "lazy"}
          decoding="async"
        />
      ))}
      <div className="rotator-dots" aria-hidden="true">
        {slides.map((slide, i) => (
          <span key={slide.src} className={i === index ? "is-active" : ""} />
        ))}
      </div>
    </div>
  );
}

function SareeGallery() {
  const [filter, setFilter] = useState<(typeof galleryFilters)[number]>("All");
  const [active, setActive] = useState<number | null>(null);
  const items = galleryItems.filter((item) => filter === "All" || item.category === filter);

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") setActive((i) => (i === null ? i : (i + 1) % items.length));
      if (event.key === "ArrowLeft")
        setActive((i) => (i === null ? i : (i - 1 + items.length) % items.length));
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [active, items.length]);

  const current = active === null ? null : items[active];

  return (
    <>
      <div className="gallery-filters" role="group" aria-label="Filter sarees">
        {galleryFilters.map((name) => (
          <button
            key={name}
            type="button"
            className={`gallery-filter${filter === name ? " is-active" : ""}`}
            aria-pressed={filter === name}
            onClick={() => {
              setFilter(name);
              setActive(null);
            }}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="gallery-grid">
        {items.map((item, index) => (
          <button
            type="button"
            className="gallery-tile"
            key={item.src}
            onClick={() => setActive(index)}
            aria-label={`View larger: ${item.alt}`}
          >
            <img src={item.src} alt={item.alt} width={864} height={1152} loading="lazy" decoding="async" />
          </button>
        ))}
      </div>

      {current && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          onClick={() => setActive(null)}
        >
          <button type="button" className="lightbox-close" aria-label="Close" onClick={() => setActive(null)}>
            <X size={22} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="lightbox-nav lightbox-prev"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation();
              setActive((active! - 1 + items.length) % items.length);
            }}
          >
            <ChevronLeft size={26} aria-hidden="true" />
          </button>
          <img src={current.src} alt={current.alt} onClick={(e) => e.stopPropagation()} />
          <button
            type="button"
            className="lightbox-nav lightbox-next"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation();
              setActive((active! + 1) % items.length);
            }}
          >
            <ChevronRight size={26} aria-hidden="true" />
          </button>
          <p className="lightbox-count">
            {current.category} · {active! + 1} / {items.length}
          </p>
        </div>
      )}
    </>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const updateHeader = () => setIsScrolled(window.scrollY > 32);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className={`site-header${isScrolled ? " is-scrolled" : ""}`}>
        <div className="header-inner">
          <BrandLockup />

          <nav className="desktop-navigation" aria-label="Primary navigation">
            {navigation.map((item) => (
              <a href={item.href} key={item.label}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a className="button button-primary header-order" href={instagramUrl} target="_blank" rel="noreferrer">
              Order now <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
            </a>
            <button
              className="menu-toggle"
              type="button"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>

        <nav
          className="mobile-navigation"
          id="mobile-navigation"
          aria-label="Mobile navigation"
          hidden={!menuOpen}
        >
          {navigation.map((item) => (
            <a href={item.href} key={item.label} onClick={closeMenu}>
              {item.label} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ))}
          <a href={instagramUrl} target="_blank" rel="noreferrer" onClick={closeMenu}>
            Order on Instagram <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="home" aria-labelledby="hero-title">
          <img
            className="hero-image"
            src={images.hero}
            alt="A woman wearing a magenta handloom saree with a gold zari border"
            width={1086}
            height={1448}
            fetchPriority="high"
          />
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-content page-container">
            <p className="eyebrow eyebrow-light">
              <span className="eyebrow-rule" aria-hidden="true" /> THE ART OF INDIAN HANDLOOMS
            </p>
            <h1 id="hero-title">
              Tradition woven
              <br />
              with <em>elegance.</em>
            </h1>
            <p className="hero-intro">
              Discover the timeless beauty of authentic Mangalgiri and Kalamkari handlooms,
              thoughtfully sourced from local artisans.
            </p>
            <div className="hero-actions">
              <a className="button button-light" href="#collections">
                Explore our collection <ArrowDownRight size={16} aria-hidden="true" />
              </a>
              <a className="button button-primary" href={instagramUrl} target="_blank" rel="noreferrer">
                Order now <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="hero-side-note" aria-hidden="true">
            MACHILIPATNAM · ANDHRA PRADESH
          </div>
          <a className="hero-scroll-cue" href="#collections" aria-label="Scroll to collections">
            <span>SCROLL TO DISCOVER</span>
            <ArrowDownRight size={17} aria-hidden="true" />
          </a>
          <div className="hero-index" aria-hidden="true">
            <span>01</span> <i /> 04
          </div>
        </section>

        <section className="craft-strip" aria-label="Our promise">
          <div className="craft-strip-inner page-container">
            <p><span className="strip-dot" /> Woven by hand</p>
            <span className="strip-separator" aria-hidden="true" />
            <p><span className="strip-dot" /> Sourced with care</p>
            <span className="strip-separator" aria-hidden="true" />
            <p><span className="strip-dot" /> Rooted in Andhra</p>
          </div>
        </section>

        <section className="collections-section section-space" id="collections" aria-labelledby="collections-title">
          <div className="page-container">
            <Reveal className="section-heading section-heading-centered">
              <p className="eyebrow"><span className="eyebrow-rule" /> OUR COLLECTIONS</p>
              <h2 id="collections-title">Discover our handloom collections</h2>
              <p className="section-subtitle">Two timeless traditions. Countless stories woven into every thread.</p>
            </Reveal>

            <div className="collection-list">
              <Reveal className="collection-feature">
                <figure className="collection-image-wrap">
                  <RotatingImage slides={mangalgiriSlides} />
                  <figcaption className="image-caption"><span>01</span> THE QUIET ART OF WEAVING</figcaption>
                </figure>
                <div className="collection-copy">
                  <p className="eyebrow"><span className="eyebrow-rule" /> ANDHRA PRADESH · HANDLOOM</p>
                  <h3>Mangalgiri <em>Sarees</em></h3>
                  <p>
                    Celebrated for their understated elegance, Mangalgiri sarees are renowned for
                    their fine cotton texture, distinctive borders, and beautiful simplicity. Woven
                    in the historic town of Mangalagiri in Andhra Pradesh, they carry generations of
                    traditional weaving craftsmanship.
                  </p>
                  <a className="text-link" href={instagramUrl} target="_blank" rel="noreferrer">
                    Explore on Instagram <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                  <span className="collection-ornament" aria-hidden="true">VNM · 01</span>
                </div>
              </Reveal>

              <Reveal className="collection-feature is-reversed">
                <figure className="collection-image-wrap">
                  <RotatingImage slides={kalamkariSlides} />
                  <figcaption className="image-caption"><span>02</span> STORIES IN EVERY MOTIF</figcaption>
                </figure>
                <div className="collection-copy">
                  <p className="eyebrow"><span className="eyebrow-rule" /> ARTISTRY · STORYTELLING</p>
                  <h3>Kalamkari <em>Sarees</em></h3>
                  <p>
                    A centuries-old Indian textile art, Kalamkari is known for intricate hand-painted
                    or traditionally block-printed designs. Inspired by mythology, nature, and
                    storytelling, every creation reflects the beauty of Indian artistic heritage.
                  </p>
                  <a className="text-link" href={instagramUrl} target="_blank" rel="noreferrer">
                    Explore on Instagram <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                  <span className="collection-ornament" aria-hidden="true">VNM · 02</span>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="story-section section-space" id="about" aria-labelledby="story-title">
          <div className="story-layout page-container">
            <Reveal className="story-visual">
              <div className="story-image-frame">
                <img
                  src={images.weaving}
                  alt="An artisan's hands carefully weaving indigo cloth on a traditional wooden loom"
                  width={1344}
                  height={768}
                  loading="lazy"
                />
              </div>
              <div className="story-seal" aria-label="From Machilipatnam, with care">
                <span>FROM OUR REGION</span>
                <strong>WITH<br />CARE</strong>
                <span>ANDHRA PRADESH</span>
              </div>
              <p className="story-image-caption">The beauty lives in the hands that make it.</p>
            </Reveal>

            <Reveal className="story-copy">
              <p className="eyebrow"><span className="eyebrow-rule" /> A NOTE FROM VNM</p>
              <h2 id="story-title">A story woven <em>in tradition.</em></h2>
              <p>
                At VNM Sarees, we believe every saree carries a story — of tradition, craftsmanship,
                and the hands that bring it to life.
              </p>
              <p>
                Our journey is inspired by the timeless beauty of Indian handlooms, especially the
                rich weaving traditions of Andhra Pradesh. We bring you thoughtfully sourced
                Mangalgiri and Kalamkari sarees from local weavers, celebrating their artistry while
                making authentic traditional sarees accessible to women who cherish timeless elegance.
              </p>
              <p>
                Every saree we share is a celebration of culture, heritage, and the beauty of being
                uniquely Indian.
              </p>

              <div className="values-list">
                {values.map(({ icon: Icon, title, detail }) => (
                  <div className="value-item" key={title}>
                    <span className="value-icon"><Icon size={18} strokeWidth={1.5} aria-hidden="true" /></span>
                    <span className="value-copy"><strong>{title}</strong><small>{detail}</small></span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section className="heritage-banner" aria-label="Our handloom heritage">
          <img
            src={images.weaving}
            alt=""
            width={1344}
            height={768}
            loading="lazy"
            aria-hidden="true"
          />
          <div className="heritage-overlay" aria-hidden="true" />
          <Reveal className="heritage-copy">
            <p className="eyebrow eyebrow-light"><span className="eyebrow-rule" /> WORN WITH PRIDE</p>
            <blockquote>“More than a saree, it’s a piece of our heritage.”</blockquote>
            <p>Celebrate the artistry of Indian handlooms. Wear tradition with pride.</p>
            <a className="button button-light" href={instagramUrl} target="_blank" rel="noreferrer">
              Find your drape <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </Reveal>
          <span className="banner-signature" aria-hidden="true">VNM Sarees</span>
        </section>

        <section className="instagram-section section-space" id="gallery" aria-labelledby="instagram-title">
          <div className="page-container">
            <Reveal className="instagram-heading">
              <div>
                <p className="eyebrow"><span className="eyebrow-rule" /> A LITTLE MORE VNM</p>
                <h2 id="instagram-title">Stay connected <em>with us.</em></h2>
                <p className="section-subtitle">Discover our latest saree collections, new arrivals, and timeless drapes.</p>
              </div>
              <a className="instagram-handle" href={instagramUrl} target="_blank" rel="noreferrer">
                <span className="instagram-icon"><Instagram size={19} aria-hidden="true" /></span>
                <span><small>FOLLOW ALONG</small><strong>@vnmsarees</strong></span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </Reveal>

            <SareeGallery />

            <div className="instagram-bottom">
              <span>THE LATEST FROM OUR LITTLE CORNER OF THE WORLD</span>
              <a className="button button-outline" href={instagramUrl} target="_blank" rel="noreferrer">
                Follow us on Instagram <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="contact" aria-labelledby="contact-title">
        <div className="footer-top page-container">
          <div className="footer-brand-block">
            <BrandLockup />
            <p className="footer-tagline">Tradition woven<br /><em>with elegance.</em></p>
            <p className="footer-location"><MapPin size={15} aria-hidden="true" /> Machilipatnam, Andhra Pradesh, India</p>
          </div>

          <div className="footer-contact-block">
            <p className="eyebrow eyebrow-light"><span className="eyebrow-rule" /> WE’D LOVE TO HEAR FROM YOU</p>
            <h2 id="contact-title">Get in touch.</h2>
            <div className="contact-links">
              <a href="tel:9347671219"><span><Phone size={17} aria-hidden="true" /> Call us</span><strong>93476 71219</strong><ArrowUpRight size={15} aria-hidden="true" /></a>
              <a href="mailto:vnmsarees@gmail.com"><span><Mail size={17} aria-hidden="true" /> Write to us</span><strong>vnmsarees@gmail.com</strong><ArrowUpRight size={15} aria-hidden="true" /></a>
              <a href={instagramUrl} target="_blank" rel="noreferrer"><span><Instagram size={17} aria-hidden="true" /> Instagram</span><strong>@vnmsarees</strong><ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>
          </div>

          <a className="whatsapp-link" href="https://wa.me/919347671219" target="_blank" rel="noreferrer" aria-label="Message VNM Sarees on WhatsApp">
            <MessageCircle size={21} aria-hidden="true" />
            <span>Chat with us</span>
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>

        <div className="footer-bottom page-container">
          <span>© 2026 VNM Sarees. All rights reserved.</span>
          <span>Made with care, rooted in tradition.</span>
          <a href="#home">Back to top <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </footer>
    </div>
  );
}
