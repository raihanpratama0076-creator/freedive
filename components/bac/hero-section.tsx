"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, MapPin, ChevronDown } from "lucide-react";
import { PHOTOS } from "@/data/images";
import { Bubbles } from "@/components/ocean/bubbles";
import { Caustics, GodRays } from "@/components/ocean/caustics";
import { MarineParticles } from "@/components/ocean/marine-particles";
import { letterBlur } from "@/lib/motion";

function AnimatedWords({
  text,
  className = "",
  offset = 0,
}: {
  text: string;
  className?: string;
  offset?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block whitespace-nowrap">
          <motion.span
            className="inline-block"
            variants={letterBlur}
            custom={offset + i}
          >
            {word}
          </motion.span>
          {i < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

const HERO_SLIDES = [
  { src: PHOTOS.hero, alt: PHOTOS.heroAlt },
  { src: "/images/photos/deepwall.png", alt: "Penjelajahan dinding karang dalam" },
  { src: "/images/photos/turtle.png", alt: "Berenang bersama penyu di laut terbuka" },
  { src: "/images/photos/reef1.png", alt: "Terumbu karang tropis yang jernih" },
  { src: "/images/photos/surface.png", alt: "Cahaya matahari menembus permukaan laut" },
];

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Depth layers move at different speeds - background slowest
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "38%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const hazeOpacity = useTransform(scrollYProgress, [0, 1], [0.35, 0.85]);

  return (
    <section
      ref={ref}
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
      aria-label="EVERY DIVE  - masuki kedalaman biru"
    >
      {/* ── Layer 1: cinematic photo slideshow, slowest ── */}
      <motion.div
        style={reduced ? undefined : { y: bgY }}
        className="absolute inset-0 will-change-transform"
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={HERO_SLIDES[slideIdx].src}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={HERO_SLIDES[slideIdx].src}
              alt={HERO_SLIDES[slideIdx].alt}
              fill
              priority={slideIdx === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* ── Layer 2: underwater grading & vignette ── */}
      <div className="absolute inset-0 bg-gradient-to-b from-abyss-950/72 via-abyss-950/28 to-abyss-950" />
      <div className="absolute inset-0 bg-gradient-to-r from-abyss-950/72 via-transparent to-abyss-900/30" />
      <motion.div
        style={reduced ? { opacity: 0.5 } : { opacity: hazeOpacity }}
        className="absolute inset-0 bg-gradient-to-t from-abyss-950 via-transparent to-ocean-500/10"
      />

      {/* ── Layer 3: light & life ── */}
      <GodRays />
      <Caustics intensity={0.8} />
      <Bubbles count={18} seed={7} />
      <MarineParticles density={46} />

      <motion.div
        style={
          reduced
            ? undefined
            : { y: contentY, opacity: contentOpacity }
        }
        className="relative z-10 mx-auto w-full max-w-7xl px-3 pb-14 pt-16 sm:px-5 sm:pb-28 sm:pt-36 lg:px-8"
      >
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
          className="max-w-full sm:max-w-3xl"
        >
          {/* Eyebrow */}
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { delay: 0.35, duration: 0.7 },
              },
            }}
            className="mb-6 flex items-center gap-3 text-[11px] font-bold tracking-[0.42em] text-lagoon-300 sm:text-xs"
          >
            FUNDIVE
          </motion.p>

          {/* Heading */}
          <h1 className="font-display text-[12vw] font-bold leading-[0.8] tracking-[-0.07em] text-foam-50 sm:text-7xl lg:text-[86px]">
            <span className="block sm:inline-block">
              <AnimatedWords text="LAUT" offset={2} />
            </span>
            <span className="text-gradient-lagoon block sm:inline-block animate-[gradient-pan_7s_ease-in-out_infinite]">
              <AnimatedWords text="MEMANGGILMU." offset={4} />
            </span>
          </h1>

          {/* Description */}
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { delay: 1.15, duration: 0.8 },
              },
            }}
            className="mt-4 max-w-[18rem] text-[14px] leading-relaxed text-foam-100/80 sm:mt-7 sm:max-w-xl sm:text-base lg:text-lg"
          >
            Jelajahi dunia yang hening di bawah permukaan. Belajar freediving, temukan
            peralatan yang tepat, dan jadilah bagian dari komunitas yang hidup untuk laut.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { delay: 1.4, duration: 0.8 },
              },
            }}
            className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <Link
              href="#learn"
              className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-lagoon-400 px-5 py-3.5 text-sm font-bold text-abyss-950 transition-all duration-300 hover:bg-lagoon-300 hover:shadow-[0_0_40px_-8px_rgba(45,217,199,0.65)] sm:w-auto sm:px-7 sm:py-4"
            >
              Jelajahi Kursus Freediving
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="#gear"
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-foam-50/25 px-5 py-3.5 text-sm font-bold text-foam-50 backdrop-blur-sm transition-all duration-300 hover:border-lagoon-300/60 hover:bg-foam-50/5 hover:text-lagoon-300 sm:w-auto sm:px-7 sm:py-4"
            >
              Lihat Peralatan
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#learn"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2"
        aria-label="Gulir ke bawah untuk melihat kursus"
      >
        <span className="flex flex-col items-center gap-2.5 text-foam-100/60 transition-colors hover:text-lagoon-300">
          <span className="text-[10px] font-bold tracking-[0.4em]">SELAMI</span>
          <span className="relative h-12 w-6 overflow-hidden rounded-full border border-foam-50/30">
            <span className="absolute left-1/2 top-2 h-1.5 w-1.5 -translate-x-1/2 animate-scroll-dot rounded-full bg-lagoon-300" />
          </span>
          <ChevronDown className="h-3.5 w-3.5 animate-bounce" />
        </span>
      </motion.a>
    </section>
  );
}
