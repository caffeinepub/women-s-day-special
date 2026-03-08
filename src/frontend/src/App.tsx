import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronDown, Heart, Quote, Star } from "lucide-react";
import { useEffect, useRef } from "react";
import { useGetAllTributes } from "./hooks/useQueries";

/* ─────────────────────────────────────────────
   FALLBACK QUOTES
───────────────────────────────────────────── */
const FALLBACK_QUOTES: string[] = [
  "A strong woman knows she has strength enough for the journey, but a woman of strength knows it is in the journey where she will become strong.",
  "She is water. Powerful enough to drown you, soft enough to cleanse you, deep enough to save you.",
  "The most alluring thing a woman can have is confidence. — Beyoncé",
  "She remembered who she was and the game changed. — Lalah Delia",
  "A woman with a voice is, by definition, a strong woman. — Melinda Gates",
];

/* ─────────────────────────────────────────────
   FLOATING PARTICLES (replacing petals)
───────────────────────────────────────────── */
function FloatingParticles() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 overflow-hidden pointer-events-none z-10"
    >
      {Array.from({ length: 15 }, (_, i) => (
        <div
          key={`particle-${i + 1}`}
          className={`particle particle-${i + 1}`}
        />
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────
   HERO SECTION
───────────────────────────────────────────── */
function HeroSection() {
  return (
    <section
      data-ocid="hero.section"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/assets/uploads/IMG20260123172455-1.jpg')",
        }}
      />
      {/* Dark overlay for masculine feel */}
      <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.08_0.04_240/0.75)] via-[oklch(0.12_0.06_220/0.65)] to-[oklch(0.10_0.05_240/0.80)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.15_0.08_200/0.3)] via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Date badge */}
        <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          <Badge className="mb-8 px-5 py-2 text-sm font-body font-medium tracking-widest uppercase bg-[oklch(0.55_0.14_200/0.30)] text-[oklch(0.90_0.06_180)] border border-[oklch(0.60_0.14_200/0.5)] backdrop-blur-sm">
            March 8, 2026
          </Badge>
        </div>

        {/* Main headline */}
        <h1
          className="font-display text-6xl md:text-7xl lg:text-8xl font-bold text-[oklch(0.95_0.04_60)] leading-tight mb-6 animate-pulse-glow"
          style={{
            textShadow:
              "0 0 30px oklch(0.70 0.14 200 / 0.5), 0 3px 12px oklch(0 0 0 / 0.5)",
          }}
        >
          Happy Women's Day
        </h1>

        {/* Decorative divider */}
        <div
          className="flex items-center justify-center gap-4 mb-6 animate-fade-in-up"
          style={{ animationDelay: "0.4s" }}
        >
          <div className="h-px w-16 bg-[oklch(0.70_0.14_200/0.7)]" />
          <Star className="w-5 h-5 text-[oklch(0.80_0.14_70)] fill-[oklch(0.80_0.14_70)]" />
          <div className="h-px w-16 bg-[oklch(0.70_0.14_200/0.7)]" />
        </div>

        {/* Sub-headline */}
        <p
          className="font-body text-xl md:text-2xl text-[oklch(0.88_0.04_60/0.9)] font-light tracking-wide max-w-xl mx-auto animate-fade-in-up"
          style={{ animationDelay: "0.6s" }}
        >
          For my best friend, Madhu — because you deserve to be celebrated
        </p>
      </div>

      {/* Scroll arrow */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce-arrow text-[oklch(0.80_0.14_70)]">
        <ChevronDown className="w-8 h-8 drop-shadow-lg" />
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   DEDICATION CARD
───────────────────────────────────────────── */
function DedicationSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.classList.add("visible");
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="reveal py-24 px-6"
      data-ocid="dedication.card"
    >
      <div className="max-w-3xl mx-auto relative">
        {/* Card */}
        <div className="relative bg-[oklch(0.14_0.04_240)] rounded-3xl border border-[oklch(0.30_0.08_220)] shadow-[0_8px_60px_oklch(0.45_0.14_220/0.25),0_2px_20px_oklch(0_0_0/0.3)] p-10 md:p-16 text-center">
          {/* Title */}
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[oklch(0.90_0.06_60)] mb-3">
            To Madhu
          </h2>

          {/* Divider */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="h-0.5 w-12 bg-[oklch(0.55_0.14_200/0.7)]" />
            <Heart className="w-4 h-4 text-[oklch(0.70_0.18_10)] fill-[oklch(0.70_0.18_10)]" />
            <div className="h-0.5 w-12 bg-[oklch(0.55_0.14_200/0.7)]" />
          </div>

          {/* Message */}
          <p className="font-body text-lg md:text-xl text-[oklch(0.78_0.04_220)] leading-relaxed tracking-wide">
            Real ones are hard to find, and you are one of them. You bring so
            much light, energy, and genuine care into everyone's life around
            you. On this day I just want to say — I'm proud to call you my best
            friend, and grateful every day that you're in my corner.
          </p>

          <p className="font-display text-2xl md:text-3xl text-[oklch(0.85_0.10_60)] mt-8 font-semibold">
            Happy Women's Day, Madhu.
          </p>

          {/* Top accent line */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-[oklch(0.55_0.14_200)] to-transparent rounded-full" />
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   GALLERY SECTION
───────────────────────────────────────────── */
const PHOTOS = [
  { src: "/assets/photo1.jpg", caption: "Our first pic together <3" },
  { src: "/assets/photo2.jpg", caption: "Always smiling" },
  { src: "/assets/photo3.jpg", caption: "You being crazy as always" },
  { src: "/assets/photo4.jpg", caption: "The dancing girl" },
  { src: "/assets/photo5.jpg", caption: "Foodie Queen" },
  { src: "/assets/photo6.jpg", caption: "Meesala pilla" },
];

const OCID_GALLERY = [
  "gallery.item.1",
  "gallery.item.2",
  "gallery.item.3",
  "gallery.item.4",
  "gallery.item.5",
  "gallery.item.6",
] as const;

function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const sectionObs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) section.classList.add("visible");
      },
      { threshold: 0.1 },
    );
    sectionObs.observe(section);

    const cardObs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.classList.add("visible");
            cardObs.unobserve(el);
          }
        }
      },
      { threshold: 0.1 },
    );
    for (const card of cardRefs.current) {
      if (card) cardObs.observe(card);
    }

    return () => {
      sectionObs.disconnect();
      cardObs.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      data-ocid="gallery.section"
      className="reveal py-24 px-6 bg-gradient-to-b from-[oklch(0.12_0.04_240)] to-[oklch(0.10_0.04_230)]"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-14">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[oklch(0.90_0.06_60)] mb-4">
            Memories We Cherish
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-0.5 w-20 bg-[oklch(0.55_0.14_200/0.6)]" />
            <Star className="w-4 h-4 text-[oklch(0.80_0.14_70)] fill-[oklch(0.80_0.14_70)]" />
            <div className="h-0.5 w-20 bg-[oklch(0.55_0.14_200/0.6)]" />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {PHOTOS.map((photo, i) => (
            <div
              key={photo.src}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              data-ocid={OCID_GALLERY[i]}
              className="gallery-card reveal rounded-2xl overflow-hidden cursor-pointer group relative shadow-[0_4px_20px_oklch(0_0_0/0.4)] transition-transform duration-300 hover:scale-105 hover:shadow-[0_8px_40px_oklch(0.45_0.14_220/0.35)]"
              style={{ transitionDelay: `${i * 0.1}s` } as React.CSSProperties}
            >
              <div className="aspect-square relative">
                <img
                  src={photo.src}
                  alt={photo.caption}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                {/* Caption overlay on hover */}
                <div className="caption-overlay absolute inset-0 bg-gradient-to-t from-[oklch(0.08_0.06_240/0.85)] via-[oklch(0.12_0.04_240/0.4)] to-transparent flex items-end p-4">
                  <span className="font-body text-[oklch(0.92_0.06_60)] text-base font-semibold drop-shadow-md">
                    {photo.caption}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   QUOTE CARD
───────────────────────────────────────────── */
function QuoteCard({
  quote,
  index,
  ocid,
}: {
  quote: string;
  index: number;
  ocid: string;
}) {
  return (
    <div
      data-ocid={ocid}
      className="reveal flex-shrink-0 w-72 md:w-80 bg-[oklch(0.14_0.04_240)] rounded-2xl border border-[oklch(0.28_0.08_220)] p-7 shadow-[0_4px_24px_oklch(0_0_0/0.3)] relative overflow-hidden"
      style={{ transitionDelay: `${index * 0.12}s` } as React.CSSProperties}
    >
      {/* Giant decorative quotation mark */}
      <div
        className="absolute top-2 left-3 font-display text-8xl leading-none text-[oklch(0.55_0.14_200/0.20)] select-none pointer-events-none"
        aria-hidden="true"
      >
        "
      </div>
      <Quote
        className="w-5 h-5 text-[oklch(0.65_0.14_200)] mb-4 relative z-10"
        aria-hidden="true"
      />
      <p className="font-body text-base text-[oklch(0.80_0.04_220)] leading-relaxed relative z-10">
        {quote}
      </p>
      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[oklch(0.55_0.14_200/0.5)] to-transparent" />
    </div>
  );
}

const QUOTE_OCIDS = [
  "quotes.item.1",
  "quotes.item.2",
  "quotes.item.3",
  "quotes.item.4",
  "quotes.item.5",
] as const;

/* ─────────────────────────────────────────────
   QUOTES SECTION
───────────────────────────────────────────── */
function QuotesSection() {
  const { data: backendQuotes, isLoading } = useGetAllTributes();
  const sectionRef = useRef<HTMLElement>(null);

  const quotes = (() => {
    const merged = [
      ...(backendQuotes && backendQuotes.length > 0 ? backendQuotes : []),
      ...FALLBACK_QUOTES,
    ];
    return Array.from(new Set(merged)).slice(0, 5);
  })();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.classList.add("visible");
      },
      { threshold: 0.1 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-ocid="quotes.section"
      className="reveal py-24 px-6 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[oklch(0.90_0.06_60)] mb-4">
            Words That Inspire
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-0.5 w-20 bg-[oklch(0.55_0.14_200/0.6)]" />
            <Heart className="w-4 h-4 text-[oklch(0.70_0.18_10)] fill-[oklch(0.70_0.18_10)]" />
            <div className="h-0.5 w-20 bg-[oklch(0.55_0.14_200/0.6)]" />
          </div>
        </div>

        {/* Loading skeletons */}
        {isLoading && (
          <div
            data-ocid="quotes.loading_state"
            className="flex gap-5 overflow-x-auto pb-4 snap-x"
          >
            {(["sk-a", "sk-b", "sk-c"] as const).map((id) => (
              <div
                key={id}
                className="flex-shrink-0 w-72 md:w-80 rounded-2xl overflow-hidden"
              >
                <Skeleton className="h-40 w-full skeleton-shimmer" />
              </div>
            ))}
          </div>
        )}

        {/* Quotes scroll */}
        {!isLoading && (
          <div className="flex gap-5 overflow-x-auto pb-4 snap-x scrollbar-thin">
            {quotes.map((quote, i) => (
              <QuoteCard
                key={quote.slice(0, 40)}
                quote={quote}
                index={i}
                ocid={QUOTE_OCIDS[Math.min(i, QUOTE_OCIDS.length - 1)]}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   FINAL MESSAGE SECTION
───────────────────────────────────────────── */
function FinalMessageSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.classList.add("visible");
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      data-ocid="message.section"
      className="reveal py-28 px-6 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.18 0.08 240) 0%, oklch(0.13 0.06 220) 40%, oklch(0.20 0.10 200) 100%)",
      }}
    >
      {/* Decorative radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, oklch(0.45 0.14 200 / 0.12), transparent)",
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        {/* Icon */}
        <div className="flex justify-center mb-8">
          <Star
            className="w-14 h-14 drop-shadow-lg"
            style={{
              color: "oklch(0.90 0.12 60)",
              fill: "oklch(0.80 0.14 70)",
            }}
            aria-hidden="true"
          />
        </div>

        {/* Main message */}
        <h2
          className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-snug mb-8"
          style={{
            color: "oklch(0.95 0.04 60)",
            textShadow: "0 2px 20px oklch(0 0 0 / 0.4)",
          }}
        >
          You are seen.
          <br />
          You are valued.
          <br />
          You are extraordinary.
        </h2>

        {/* Divider */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-16 bg-[oklch(0.55_0.14_200/0.6)]" />
          <Star className="w-5 h-5 text-[oklch(0.80_0.14_70)] fill-[oklch(0.80_0.14_70)]" />
          <div className="h-px w-16 bg-[oklch(0.55_0.14_200/0.6)]" />
        </div>

        <p
          className="font-body text-xl md:text-2xl font-light tracking-wide"
          style={{ color: "oklch(0.80_0.05_220)" }}
        >
          From your best friend, with respect and pride — Happy Women's Day,
          Madhu.
        </p>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   FOOTER
───────────────────────────────────────────── */
function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  );

  return (
    <footer className="py-10 px-6 bg-[oklch(0.10_0.04_240)] border-t border-[oklch(0.25_0.07_220)]">
      <div className="max-w-4xl mx-auto text-center space-y-2">
        <div className="flex items-center justify-center gap-2 text-[oklch(0.60_0.05_220)] font-body text-sm font-medium tracking-wide">
          <Star
            className="w-4 h-4 text-[oklch(0.75_0.14_70)] fill-[oklch(0.75_0.14_70)]"
            aria-hidden="true"
          />
          <span>Happy International Women's Day · March 8, 2026</span>
          <Star
            className="w-4 h-4 text-[oklch(0.75_0.14_70)] fill-[oklch(0.75_0.14_70)]"
            aria-hidden="true"
          />
        </div>
        <p className="text-xs text-[oklch(0.45_0.04_220/0.7)] font-body">
          © {year}. Built with{" "}
          <Heart
            className="inline w-3 h-3 text-[oklch(0.65_0.18_10)] fill-[oklch(0.65_0.18_10)]"
            aria-hidden="true"
          />{" "}
          using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-[oklch(0.70_0.10_200)] transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </footer>
  );
}

/* ─────────────────────────────────────────────
   ROOT APP
───────────────────────────────────────────── */
export default function App() {
  return (
    <div className="relative min-h-screen bg-background font-body overflow-x-hidden">
      <FloatingParticles />
      <main>
        <HeroSection />
        <DedicationSection />
        <GallerySection />
        <QuotesSection />
        <FinalMessageSection />
      </main>
      <Footer />
    </div>
  );
}
