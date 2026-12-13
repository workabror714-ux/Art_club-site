import { motion } from 'framer-motion';
import { Star, Quote, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { AnimatedCounter, SpotlightCard } from './MotionPrimitives';

const PARTNERS = [
  'IMARAT GROUP',
  'POWERYARN',
  'VIVASAM',
  'ZEIN APP',
  'TEZ GO',
  'SPORTFOOD',
  'VAQT BOT',
];

export function AboutSection({ t, onOpenBooking }) {
  return (
    <section id="about" className="relative bg-transparent py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        {/* Top Statement Row */}
        <div className="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-300"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff331f] shadow-[0_0_8px_#ff331f]" />
              <span>{t.about.badge}</span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <h2 className="text-2xl font-semibold leading-[1.22] tracking-tight text-zinc-100 sm:text-4xl lg:text-[40px]">
              {t.about.statementBefore}
              <span className="text-crimson-accent">{t.about.statementRed1}</span>
              {t.about.statementMid1}
              <span className="text-crimson-accent">{t.about.statementRed2}</span>
              {t.about.statementMid2}
              <span className="text-crimson-accent">{t.about.statementRed3}</span>
              {t.about.statementAfter}
            </h2>
          </motion.div>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Large Card: Studio Location + Red Studio Photography */}
          <SpotlightCard delay={0.1} className="rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <div className="flex h-full flex-col justify-between gap-6">
              <div className="text-center">
                <div className="mb-3 inline-flex items-center gap-2 text-xs text-zinc-400">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff331f] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ff331f]" />
                  </span>
                  <span>{t.about.leftCard.status}</span>
                </div>

                <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                  {t.about.leftCard.locationPrefix}
                  <span className="text-crimson-accent">{t.about.leftCard.locationHighlight}</span>
                </h3>

                <div className="mt-5">
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={onOpenBooking}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-black/80 px-5 py-2.5 text-xs font-semibold text-white shadow-lg transition-colors hover:border-[#ff331f]/50"
                  >
                    <span>{t.about.leftCard.cta}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#ff331f]" />
                  </motion.button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {t.about.benefits.map((b) => (
                  <div
                    key={b.title}
                    className="rounded-2xl border border-white/10 bg-black/45 p-4 transition-colors hover:border-[#ff331f]/35"
                  >
                    <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold text-white">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#ff4229]" />
                      <span>{b.title}</span>
                    </div>
                    <p className="text-[11px] leading-relaxed text-zinc-400">{b.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>

          {/* Right Column: Stats Card + Testimonial Card */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {/* Top Stat Card (120+) */}
            <SpotlightCard delay={0.2} className="flex-1 rounded-3xl p-6 sm:p-8">
              <div className="flex h-full flex-col justify-between gap-8">
                <p className="max-w-sm text-sm leading-relaxed text-zinc-300">
                  {t.about.rightTopCard.description}
                </p>

                <div className="flex items-end justify-between gap-4">
                  <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5">
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.25 + i * 0.08, type: 'spring' }}
                      >
                        <Star className="h-3.5 w-3.5 fill-zinc-200 text-zinc-200" />
                      </motion.div>
                    ))}
                  </div>

                  <div className="text-5xl font-bold tracking-tight text-white sm:text-6xl">
                    <AnimatedCounter
                      value={t.about.rightTopCard.value}
                      suffix={t.about.rightTopCard.suffix}
                    />
                  </div>
                </div>
              </div>
            </SpotlightCard>

            {/* Bottom Agency Philosophy Card */}
            <SpotlightCard delay={0.3} className="rounded-3xl p-6 sm:p-7">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="flex h-20 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-black/50 p-3 sm:h-24 sm:w-28">
                  <img
                    src="/artclub-logo.png"
                    alt={t.about.testimonial.author}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="flex flex-col justify-between">
                  <Quote className="mb-2 h-5 w-5 text-white/80" />
                  <p className="text-sm font-medium leading-relaxed text-zinc-200">
                    {t.about.testimonial.quote}
                  </p>
                  <div className="mt-3 text-xs text-zinc-400">
                    <span className="font-semibold text-zinc-200">
                      {t.about.testimonial.author}
                    </span>
                    <span className="mx-1.5 text-zinc-600">|</span>
                    <span>{t.about.testimonial.role}</span>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </div>

        {/* Trusted Brands Infinite Marquee */}
        <div className="mt-16 flex flex-col items-start gap-6 border-y border-white/10 py-7 sm:flex-row sm:items-center">
          <p className="w-48 shrink-0 text-xs font-medium leading-snug text-zinc-500">
            {t.marquee.label}
          </p>

          <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div className="animate-marquee flex items-center gap-12">
              {[...PARTNERS, ...PARTNERS].map((brand, index) => (
                <div
                  key={`${brand}-${index}`}
                  className="flex shrink-0 items-center gap-2 text-sm font-bold tracking-[0.18em] text-zinc-500 transition-colors hover:text-zinc-200"
                >
                  <span className="h-2 w-2 rounded-full bg-[#ff331f]/70" />
                  <span>{brand}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
