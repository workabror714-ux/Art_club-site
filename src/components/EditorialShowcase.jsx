import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const SHOWCASE_CARDS = [
  { src: '/projects/imarat.png', label: 'Imarat Group', xFrom: -60, xTo: -360, yTo: -40, rotTo: -14 },
  { src: '/projects/power.png', label: 'PowerYarn', xFrom: -30, xTo: -185, yTo: -85, rotTo: -7 },
  { src: '/projects/vivasam.png', label: 'VIVASAM', xFrom: 0, xTo: 0, yTo: -105, rotTo: 0 },
  { src: '/projects/zein.png', label: 'ZEIN iOS', xFrom: 30, xTo: 185, yTo: -85, rotTo: 7 },
  { src: '/projects/tezgo.png', label: 'Tez GO', xFrom: 60, xTo: 360, yTo: -40, rotTo: 14 },
];

/**
 * Scroll-driven editorial statement + cascading fan of real ARTCLUB project previews
 * inspired by Awwwards SOTD transitions.
 */
export function EditorialShowcase({ t }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const textScale = useTransform(scrollYProgress, [0.15, 0.5, 0.85], [0.88, 1.04, 0.94]);
  const textOpacity = useTransform(scrollYProgress, [0.1, 0.35, 0.78, 0.95], [0.2, 1, 1, 0.35]);
  const fanProgress = useTransform(scrollYProgress, [0.18, 0.55], [0, 1]);

  return (
    <section
      ref={containerRef}
      className="relative z-10 overflow-hidden py-24 sm:py-36"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        {/* Cascading Fan of Project Mockups */}
        <div className="relative mx-auto mb-12 flex h-56 max-w-4xl items-center justify-center sm:h-72">
          {SHOWCASE_CARDS.map((card, i) => (
            <CascadeCard
              key={card.label}
              card={card}
              index={i}
              progress={fanProgress}
            />
          ))}
        </div>

        {/* Dramatic Editorial Typography */}
        <motion.div
          style={{ scale: textScale, opacity: textOpacity }}
          className="relative z-20 mx-auto max-w-4xl text-center"
        >
          <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-[#ff4229]">
            {t.editorial.eyebrow}
          </p>
          <h2 className="text-4xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl">
            {t.editorial.line1}{' '}
            <span className="text-crimson-gradient">{t.editorial.line2}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
            {t.editorial.sub}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function CascadeCard({ card, index, progress }) {
  const x = useTransform(progress, [0, 1], [card.xFrom, card.xTo]);
  const y = useTransform(progress, [0, 1], [30, card.yTo + 85]);
  const rotate = useTransform(progress, [0, 1], [0, card.rotTo]);
  const opacity = useTransform(progress, [0, 0.35, 1], [0.25, 0.9, 0.85]);
  const scale = useTransform(progress, [0, 1], [0.78, index === 2 ? 1.06 : 0.94]);

  return (
    <motion.div
      style={{
        x,
        y,
        rotate,
        opacity,
        scale,
        zIndex: index === 2 ? 15 : 10 - Math.abs(2 - index),
      }}
      className="absolute h-44 w-32 overflow-hidden rounded-2xl border border-white/15 bg-[#0e0e12] shadow-[0_24px_60px_rgba(0,0,0,0.85)] sm:h-60 sm:w-44"
    >
      <img
        src={card.src}
        alt={card.label}
        loading="lazy"
        className="h-full w-full object-cover object-top"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
      <span className="absolute bottom-2.5 left-3 text-[10px] font-semibold tracking-wide text-zinc-200">
        {card.label}
      </span>
    </motion.div>
  );
}
