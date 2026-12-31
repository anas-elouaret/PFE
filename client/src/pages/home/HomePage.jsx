import { useCallback, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight, Sparkles
} from "lucide-react";
import HeroIntro from "../../components/home/HeroIntro";
import PuzzleStory from "../../components/home/story/PuzzleStory";
import ServiceVisual from "../../components/services/ServiceVisual";
import ComparisonTable from "../../components/home/ComparisonTable";
import WorkflowSection from "../../components/home/WorkflowSection";
import FaqSection from "../../components/home/FaqSection";
import WhyChooseUsSection from "../../components/home/WhyChooseUsSection";
import DeliverablesSection from "../../components/home/DeliverablesSection";
import ProjectsSection from "../../components/home/ProjectsSection";
import RevealWords from "../../components/animations/RevealWords";
import useHomeMotion from "../../hooks/useHomeMotion";
import useSeo, { useJsonLd, ORIGIN } from "../../hooks/useSeo";

// Columns of the hero mosaic. Each tile names a service id from the shared
// asset map, so the picture always comes from the same place as the label and
// the two cannot drift apart. See src/data/serviceAssets.js for what each
// image shows.
const mosaicColumns = [
  { offset: "mt-0 lg:mt-[120px]", tiles: [
    { serviceId: "market-research", category: "marketing-strategy", labelKey: "services.marketingStrategy.title" },
    { serviceId: "tiktok-videos", category: "ugc", labelKey: "services.ugc.title" },
  ] },
  { offset: "mt-0 lg:mt-[60px]", tiles: [
    { serviceId: "social-media-design", category: "social-media", labelKey: "services_social_name" },
    { serviceId: "brand-identity", category: "graphic-design", labelKey: "services_brand_name" },
  ] },
  { offset: "mt-0", tiles: [
    { serviceId: "logo-design", category: "graphic-design", labelKey: "services_logo_name" },
    { serviceId: "product-photography", category: "photography", labelKey: "services.photography.title" },
  ] },
];

function ServiceMosaicGrid() {
  const { t, i18n } = useTranslation();

  return (
    <>
      {/* `contents` dissolves the column wrappers below lg, so the six tiles
          become direct children of the parent grid and lay out two per row.
          Three columns on a phone left each tile near 110px, too small to read
          its label. The staggered offsets only make sense once the columns
          exist again at lg. */}
      {mosaicColumns.map((column, columnIndex) => (
        <div
          key={columnIndex}
          data-column
          className={`contents lg:flex lg:flex-col lg:gap-[4px] lg:w-full ${column.offset}`}
        >
          {column.tiles.map((tile) => {
            const label = t(tile.labelKey);
            return (
              <div
                key={tile.serviceId}
                className="group relative aspect-square w-full overflow-hidden rounded-[2px]"
              >
                {/* These tiles used stock photographs, and two of them showed
                    other companies' logos — a Netflix still under "UGC" and an
                    Instagram icon under "social media design" — as if they were
                    GROWSTACK's own work. They are drawn now, like the service
                    cards, so the picture always matches the label and fills the
                    square instead of leaving a dark band under a short image. */}
                <ServiceVisual
                  service={{ id: tile.serviceId, category: tile.category }}
                  language={i18n.language}
                  fill
                />
                <div className="pointer-events-none absolute inset-0 flex items-end justify-center bg-gradient-to-t from-slate-950/85 via-slate-950/10 to-transparent p-3 text-center">
                  <span className="text-[11px] font-bold uppercase tracking-wide text-white sm:text-xs sm:tracking-wider">
                    {label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </>
  );
}

// The 3D opening needs WebGL 2, and stays out of the way of anyone who asked
// for less motion or less data. They get the still hero.
function canPlayStory() {
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    if (navigator.connection?.saveData) return false;
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}

/** The hero without 3D. */
function StillHero() {
  const { t } = useTranslation();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.8], [1, 0.95]);

  return (
    <section ref={heroRef} data-motion="hero" className="relative min-h-screen flex items-center overflow-hidden bg-white">
      <motion.div style={{ opacity: heroOpacity, scale: heroScale }} className="w-full overflow-hidden">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-24 lg:py-36 overflow-hidden">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 w-full flex flex-col justify-center"
            >
              <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider px-3 py-1 rounded-none mb-8 bg-orange-500 text-white border-2 border-orange-500">
                <Sparkles size={12} />
                {t("hero_badge")}
              </span>
              <p className="text-sm font-black uppercase tracking-[0.2em] text-slate-400 mb-3">
                {t("hero_heading2")}
              </p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.05] mb-6 text-slate-900">
                <RevealWords text={t("hero_h1")} />
              </h1>
              <p className="text-base sm:text-lg max-w-xl leading-relaxed mb-10 text-slate-600">{t("hero_desc_sub")}</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-none border-2 border-orange-500 font-black text-sm text-white bg-orange-500 hover:bg-orange-600 transition-all duration-200"
                >
                  {t("hero_cta2")}
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 w-full grid grid-cols-2 lg:grid-cols-3 gap-[4px] items-start overflow-hidden lg:pe-4"
            >
              <ServiceMosaicGrid />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function CTASection() {
  const { t } = useTranslation();

  return (
    <section
      data-motion="cta"
      className="relative overflow-hidden px-4 py-20 sm:py-32"
      style={{ background: "radial-gradient(110% 90% at 50% 35%, #14213d 0%, #0b1120 60%, #070b14 100%)" }}
    >
      <div className="relative mx-auto max-w-4xl text-center" style={{ color: "#fff" }}>
        <div className="relative mx-auto mb-8 h-[150px] w-[188px] sm:h-[220px] sm:w-[275px]" aria-hidden="true">
          <span
            data-glow
            className="absolute -inset-1/2 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(255,122,61,.55), transparent 62%)" }}
          />
          {["inset(0 50% 0 0)", "inset(0 0 0 50%)"].map((clipPath) => (
            <img
              key={clipPath}
              data-half
              src="/logo.webp"
              alt=""
              width="469"
              height="375"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-contain"
              style={{ clipPath }}
            />
          ))}
        </div>
        <h2 className="mb-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-7xl" style={{ color: "#fff" }}>
          <RevealWords text={t("cta_heading")} />
        </h2>
        <p className="mx-auto mb-10 max-w-2xl text-base leading-relaxed sm:text-lg" style={{ color: "#cbd5e1" }}>{t("cta_desc")}</p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            to="/get-started"
            className="inline-flex items-center gap-2 border-2 border-orange-500 bg-orange-500 px-8 py-4 text-sm font-black text-white transition-colors duration-200 hover:bg-orange-600"
          >
            {t("cta_cta1")}
            <ArrowRight size={14} className="rtl:rotate-180" />
          </Link>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 border-2 px-8 py-4 text-sm font-black transition-colors duration-200 hover:bg-white/10"
            style={{ color: "#fff", borderColor: "rgba(255,255,255,.35)" }}
          >
            {t("cta_cta2")}
          </Link>
        </div>
      </div>
    </section>
  );
}


// Structured data describing the agency. Every value here is already shown
// publicly on the contact page; nothing is asserted that the site does not
// already claim.
const ORGANISATION_JSONLD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "GROWSTACK",
  url: ORIGIN,
  image: `${ORIGIN}/logo.png`,
  logo: `${ORIGIN}/logo.png`,
  description:
    "Agence digitale intégrée au Maroc : stratégie marketing, réseaux sociaux, contenu UGC, design graphique, photographie et développement web.",
  email: "growstackagency@gmail.com",
  telephone: "+212631711680",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Casablanca",
    addressCountry: "MA",
  },
  areaServed: { "@type": "Country", name: "Maroc" },
  sameAs: ["https://www.instagram.com/ste_2m/"],
};

export default function HomePage() {
  const { t } = useTranslation();

  useSeo({
    title: "Agence digitale au Maroc",
    description: t("hero_desc"),
    path: "/",
  });
  useJsonLd(ORGANISATION_JSONLD, "organisation");

  // The three questions the FAQ section already answers on this page, in the
  // shape Google needs to show them directly in the results. The text is the
  // same text a visitor reads — a FAQ block that does not match the page is
  // a guidelines breach, not a shortcut.
  useJsonLd(
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [1, 2, 3].map((n) => ({
        "@type": "Question",
        name: t(`faq_q${n}`),
        acceptedAnswer: { "@type": "Answer", text: t(`faq_a${n}`) },
      })),
    },
    "faq"
  );
  const rootRef = useRef(null);
  const [story, setStory] = useState(canPlayStory);
  const dropStory = useCallback(() => setStory(false), []);
  useHomeMotion(rootRef);

  return (
    <div ref={rootRef}>
      <HeroIntro />
      {/* âââ HERO âââ */}
      {story ? <PuzzleStory onUnavailable={dropStory} /> : <StillHero />}


      {/* âââ COMPARISON TABLE âââ */}
      <div id="after-story" className="scroll-mt-16">
        <ComparisonTable />
      </div>


      {/* âââ WHY CHOOSE US âââ */}
      <WhyChooseUsSection />

      {/* A dotted band instead of a grey line: see .halftone-rule */}
      <div className="halftone-rule" aria-hidden="true" />

      {/* âââ WORKFLOW âââ */}
      <WorkflowSection />

      {/* âââ DELIVERABLES âââ */}
      <DeliverablesSection />

      <div className="halftone-rule" aria-hidden="true" />

      {/* âââ FAQ âââ */}
      <FaqSection />

      {/* âââ CTA âââ */}
      <CTASection />

      {/* --- OTHER GROWSTACK PRODUCTS --- */}
      <ProjectsSection />
    </div>
  );
}