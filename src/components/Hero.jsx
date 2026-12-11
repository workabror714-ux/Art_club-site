import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  Sparkles,
  ArrowDown,
  Instagram,
  Send,
  Palette,
  ArrowUpRight,
} from 'lucide-react';
import {
  AnimatedCounter,
  FloatingEmbers,
  RevealLine,
  SparklineChart,
  SpotlightCard,
} from './MotionPrimitives';

export function Hero({ t, onOpenBooking }) {
  // Subtle mouse-driven 3D parallax for the bioluminescent jellyfish
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 55, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 55, damping: 20 });

  const jellyX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const jellyY = useTransform(smoothY, [-0.5, 0.5], [-14, 14]);
  const jellyRotate = useTransform(smoothX, [-0.5, 0.5], [-2.5, 2.5]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen overflow-hidden bg-[#050506] pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      {/* Obsidian grid & deep crimson ambient radial glow */}
      <div className="obsidian-grid pointer-events-none absolute inset-0 opacity-60" />
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.48, 0.65, 0.48] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute left-1/2 top-[12%] h-[520px] w-[520px] -translate-x-1/2 rounded-full blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255,46,26,0.34) 0%, rgba(160,12,12,0.16) 45%, rgba(5,5,6,0) 75%)',
        }}
      />

      {/* Living Bioluminescent Jellyfish Centerpiece */}
      <motion.div
        style={{ x: jellyX, y: jellyY, rotate: jellyRotate }}
        className="pointer-events-none absolute left-1/2 top-[6%] z-0 w-[440px] -translate-x-[45%] select-none sm:w-[580px] lg:w-[680px]"
      >
        <motion.div
          animate={{
            y: [0, -16, 0],
            scale: [1, 1.028, 1],
          }}
          transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
          className="relative"
        >
          <img
            src="/images/hero-jellyfish.jpg"
            alt="Bioluminescent Art Club Centerpiece"
            className="h-auto w-full object-contain opacity-90 mix-blend-screen [mask-image:radial-gradient(ellipse_at_center,black_48%,transparent_78%)]"
          />
        </motion.div>
      </motion.div>

      <FloatingEmbers />

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Hero Column (Headline + CTAs + 3 Bottom Bento Stats) */}
          <div className="lg:col-span-7">
            {/* Top-left Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#ff4229]" />
              <span>{t.hero.badge}</span>
            </motion.div>

            {/* Headline */}
            <div className="relative mb-5">
              <h1 className="text-4xl font-bold leading-[1.03] tracking-[-0.03em] text-white sm:text-6xl xl:text-[68px]">
                <div className="flex flex-wrap items-center gap-x-5">
                  <RevealLine delay={0.08}>{t.hero.titleLine1}</RevealLine>
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.45 }}
                    className="hidden text-xs font-normal leading-tight tracking-normal text-zinc-400 sm:inline-block"
                  >
                    {t.hero.sideNoteTop}
                    <br />
                    {t.hero.sideNoteBottom}
                  </motion.span>
                </div>
                <RevealLine delay={0.18}>{t.hero.titleLine2}</RevealLine>
                <RevealLine delay={0.28}>
                  <span className="text-crimson-gradient">{t.hero.titleLine3}</span>
                </RevealLine>
              </h1>
            </div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.36, duration: 0.7 }}
              className="mb-7 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-[15px]"
            >
              {t.hero.subtitle}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.44, duration: 0.7 }}
              className="mb-12 flex flex-wrap items-center gap-3.5"
            >
              <motion.button
                whileHover={{ scale: 1.03, backgroundColor: 'rgba(255,255,255,0.1)' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollToSection('services')}
                className="cursor-pointer rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 text-xs font-semibold text-zinc-100 backdrop-blur-md transition-colors sm:text-sm"
              >
                {t.hero.ctaSecondary}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={onOpenBooking}
                className="crimson-glow-btn flex cursor-pointer items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold text-white sm:text-sm"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowUpRight className="h-4 w-4" />
              </motion.button>
            </motion.div>

            {/* Bottom 3 Stat Glass Cards */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              {t.hero.statsBottom.map((stat, idx) => (
                <SpotlightCard
                  key={stat.label}
                  crimson={stat.type === 'sparkline-crimson'}
                  delay={0.45 + idx * 0.1}
                  className="p-4"
                >
                  <p className="mb-5 text-[11px] font-medium text-zinc-400">{stat.label}</p>
                  <div className="flex items-end justify-between gap-2">
                    <span className="text-2xl font-bold tracking-tight text-white sm:text-[28px]">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </span>

                    {stat.type === 'avatars' ? (
                      <div className="flex -space-x-2">
                        {[
                          'from-rose-400 to-red-600',
                          'from-zinc-300 to-zinc-600',
                          'from-amber-400 to-red-500',
                        ].map((grad, i) => (
                          <div
                            key={i}
                            className={`h-6 w-6 rounded-full border border-black bg-gradient-to-br ${grad}`}
                          />
                        ))}
                      </div>
                    ) : (
                      <SparklineChart crimson={stat.type === 'sparkline-crimson'} />
                    )}
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>

          {/* Right Hero Column (Disciplines + Social Stack + 2 Floating Bento Cards) */}
          <div className="relative flex flex-col items-end gap-5 lg:col-span-5">
            {/* Top-right vertical discipline tags */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="hidden flex-col items-end gap-1 text-right text-[10px] font-semibold tracking-[0.22em] text-zinc-400 lg:flex"
            >
              {t.hero.disciplines.map((d, i) => (
                <span key={d} className={i === 2 ? 'text-[#ff331f]' : 'text-zinc-400'}>
                  {d}
                </span>
              ))}
            </motion.div>

            {/* Right-aligned Social column + Stacked Bento Cards */}
            <div className="flex w-full flex-col gap-4 sm:flex-row sm:items-center sm:justify-end">
              {/* Vertical Social Icons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 }}
                className="flex flex-row items-center gap-2.5 sm:flex-col"
              >
                {[
                  { Icon: Instagram, label: 'Instagram', href: '#works' },
                  { Icon: Send, label: 'Telegram', href: '#contact' },
                  { Icon: Palette, label: 'Portfolio', href: '#works' },
                ].map(({ Icon, label, href }) => (
                  <motion.a
                    key={label}
                    href={href}
                    aria-label={label}
                    whileHover={{ scale: 1.12, borderColor: 'rgba(255,51,31,0.5)' }}
                    whileTap={{ scale: 0.94 }}
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#121216]/80 text-zinc-300 backdrop-blur-md transition-colors hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </motion.a>
                ))}
              </motion.div>

              {/* Stacked Right Bento Cards */}
              <div className="flex w-full max-w-[270px] flex-col gap-3.5">
                {/* Top Mini Showcase Card */}
                <SpotlightCard delay={0.35} className="overflow-hidden p-4">
                  <div className="relative mb-3 h-32 overflow-hidden rounded-xl bg-black">
                    <motion.img
                      src="/images/hero-jellyfish.jpg"
                      alt="Art Club Preview"
                      animate={{ scale: [1.05, 1.12, 1.05] }}
                      transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
                      className="h-full w-full object-cover opacity-85"
                    />
                    <div className="absolute inset-x-0 top-0 flex items-center justify-between p-2.5 text-[10px] font-medium text-zinc-300">
                      <span>{t.hero.rightCardTop.tagLeft}</span>
                      <span className="text-zinc-400">{t.hero.rightCardTop.tagRight}</span>
                    </div>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  </div>
                  <div className="text-3xl font-bold tracking-tight text-white">
                    <AnimatedCounter
                      value={t.hero.rightCardTop.value}
                      suffix={t.hero.rightCardTop.suffix}
                    />
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-zinc-400">
                    {t.hero.rightCardTop.caption}
                  </p>
                </SpotlightCard>

                {/* Bottom Partners & CTA Card */}
                <SpotlightCard delay={0.48} className="p-4">
                  <div className="text-3xl font-bold tracking-tight text-white">
                    <AnimatedCounter
                      value={t.hero.rightCardBottom.value}
                      suffix={t.hero.rightCardBottom.suffix}
                    />
                  </div>
                  <p className="mt-0.5 text-[11px] text-zinc-400">
                    {t.hero.rightCardBottom.caption}
                  </p>

                  {/* Mini Partner Marks */}
                  <div className="my-3.5 grid grid-cols-3 gap-2 text-[9px] font-semibold tracking-wider text-zinc-500">
                    {['LUMA', 'ATELIER', 'KINETIC', 'VORTEX', 'NOIR', 'FORMA'].map((p) => (
                      <span
                        key={p}
                        className="rounded border border-white/5 bg-white/[0.02] px-1.5 py-1 text-center"
                      >
                        {p}
                      </span>
                    ))}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={onOpenBooking}
                    className="crimson-glow-btn w-full cursor-pointer rounded-full py-2 text-xs font-semibold text-white"
                  >
                    {t.hero.rightCardBottom.cta}
                  </motion.button>
                </SpotlightCard>
              </div>
            </div>

            {/* Vertical Scroll Down Indicator */}
            <motion.button
              onClick={() => scrollToSection('about')}
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-2 hidden cursor-pointer items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-500 hover:text-zinc-300 lg:flex"
            >
              <span>{t.hero.scrollDown}</span>
              <ArrowDown className="h-3 w-3 text-[#ff331f]" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
