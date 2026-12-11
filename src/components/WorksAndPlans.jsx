import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, Sparkles, ArrowUpRight } from 'lucide-react';
import { SpotlightCard } from './MotionPrimitives';

export function WorksAndPlans({ t, onOpenBooking }) {
  const [selectedFilter, setSelectedFilter] = useState(t.works.filters[0]);
  const [selectedWork, setSelectedWork] = useState(null);

  // Reset filter to "All" / "Barchasi" when language changes
  useEffect(() => {
    setSelectedFilter(t.works.filters[0]);
  }, [t]);

  const filteredWorks =
    selectedFilter === t.works.filters[0]
      ? t.works.items
      : t.works.items.filter((item) => item.category === selectedFilter);

  return (
    <>
      {/* Works / Exhibitions Gallery Section */}
      <section id="works" className="relative bg-[#050506] py-20 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-300">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff331f]" />
                <span>{t.works.badge}</span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {t.works.title}
              </h2>
              <p className="mt-2 text-sm text-zinc-400">{t.works.subtitle}</p>
            </div>

            {/* Filter Pills with spring indicator */}
            <div className="flex flex-wrap gap-1.5 rounded-full border border-white/10 bg-[#0d0d10] p-1.5">
              {t.works.filters.map((filter) => {
                const active = selectedFilter === filter;
                return (
                  <button
                    key={filter}
                    onClick={() => setSelectedFilter(filter)}
                    className={`relative cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                      active ? 'text-white' : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="worksFilterPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="crimson-glow-btn absolute inset-0 rounded-full"
                      />
                    )}
                    <span className="relative z-10">{filter}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Animated Masonry-style Grid */}
          <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {filteredWorks.map((work) => (
                <motion.div
                  layout
                  key={work.id}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setSelectedWork(work)}
                  className="group glass-panel relative cursor-pointer overflow-hidden rounded-2xl"
                >
                  <div className="relative h-72 overflow-hidden bg-black">
                    <motion.img
                      src={work.image}
                      alt={work.title}
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full w-full object-cover"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent opacity-80" />

                    <div className="absolute right-3 top-3 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 text-[10px] font-medium text-zinc-200 backdrop-blur-md">
                      {work.category}
                    </div>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-white transition-colors group-hover:text-[#ff4229]">
                        {work.title}
                      </h3>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#ff331f]" />
                    </div>
                    <p className="mt-1 text-xs text-zinc-400">
                      {work.artist} · {work.year}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Membership Plans Section */}
      <section id="plans" className="relative bg-[#050506] py-16 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <div className="mb-12 text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-300">
              <Sparkles className="h-3.5 w-3.5 text-[#ff331f]" />
              <span>{t.plans.badge}</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {t.plans.title}
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-zinc-400">{t.plans.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {t.plans.items.map((plan, idx) => (
              <SpotlightCard
                key={plan.name}
                crimson={plan.highlight}
                delay={idx * 0.1}
                className="flex flex-col justify-between rounded-3xl p-7"
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                      {plan.highlight && (
                        <span className="rounded-full bg-[#ff331f]/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#ff6b52]">
                          Popular
                        </span>
                      )}
                    </div>

                    <div className="mb-3 flex items-baseline gap-1">
                      <span className="text-4xl font-bold tracking-tight text-white">
                        {plan.price}
                      </span>
                      <span className="text-xs text-zinc-400">{plan.period}</span>
                    </div>

                    <p className="mb-6 text-sm text-zinc-400">{plan.desc}</p>

                    <ul className="mb-8 space-y-3">
                      {plan.perks.map((perk) => (
                        <li key={perk} className="flex items-start gap-2.5 text-xs text-zinc-200">
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#ff331f]/20 text-[#ff4229]">
                            <Check className="h-2.5 w-2.5" />
                          </span>
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => onOpenBooking(plan.name)}
                    className={`w-full cursor-pointer rounded-full py-2.5 text-xs font-semibold transition-all ${
                      plan.highlight
                        ? 'crimson-glow-btn text-white'
                        : 'border border-white/15 bg-white/[0.05] text-white hover:bg-white/10'
                    }`}
                  >
                    {t.plans.cta}
                  </motion.button>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* Artwork Lightbox Modal */}
      <AnimatePresence>
        {selectedWork && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedWork(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 15 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-2xl overflow-hidden rounded-3xl"
            >
              <button
                onClick={() => setSelectedWork(null)}
                className="absolute right-4 top-4 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="h-80 w-full bg-black sm:h-96">
                <img
                  src={selectedWork.image}
                  alt={selectedWork.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="mb-2 flex items-center gap-2 text-xs text-[#ff4229]">
                  <span>{selectedWork.category}</span>
                  <span>·</span>
                  <span>{selectedWork.year}</span>
                </div>
                <h3 className="text-2xl font-bold text-white">{selectedWork.title}</h3>
                <p className="mt-1 text-xs font-medium text-zinc-400">{selectedWork.artist}</p>
                <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                  {selectedWork.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
