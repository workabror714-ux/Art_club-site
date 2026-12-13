import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, ExternalLink, Sparkles } from 'lucide-react';

export function PortfolioSection({ t, onOpenBooking }) {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedWork, setSelectedWork] = useState(null);

  const filteredWorks =
    selectedFilter === 'all'
      ? t.works.items
      : t.works.items.filter((item) => item.categoryKey === selectedFilter);

  return (
    <>
      <section id="works" className="relative bg-transparent py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-300">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ff331f] shadow-[0_0_8px_#ff331f]" />
                <span>{t.works.badge}</span>
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
                {t.works.title}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
                {t.works.subtitle}
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-1.5 self-start rounded-full border border-white/10 bg-[#0d0d10] p-1.5 lg:self-auto">
              {t.works.filters.map((filter) => {
                const active = selectedFilter === filter.key;
                const count =
                  filter.key === 'all'
                    ? t.works.items.length
                    : t.works.items.filter((i) => i.categoryKey === filter.key).length;

                return (
                  <button
                    key={filter.key}
                    onClick={() => setSelectedFilter(filter.key)}
                    className={`relative flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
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
                    <span className="relative z-10">{filter.label}</span>
                    <span
                      className={`relative z-10 text-[10px] ${
                        active ? 'text-white/80' : 'text-zinc-500'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Completed Projects Grid (3 columns on desktop) */}
          <motion.div layout className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredWorks.map((work) => {
                const categoryLabel = t.works.categoryLabels[work.categoryKey];
                return (
                  <motion.div
                    layout
                    key={work.id}
                    initial={{ opacity: 0, scale: 0.94, y: 16 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    onClick={() => setSelectedWork(work)}
                    className="group glass-panel relative flex cursor-pointer flex-col overflow-hidden rounded-3xl transition-colors hover:border-[#ff331f]/40"
                  >
                    <div className="relative h-72 overflow-hidden bg-zinc-950 sm:h-80">
                      <motion.img
                        src={work.image}
                        alt={work.title}
                        loading="lazy"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full w-full object-cover object-top"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0b0e] via-black/15 to-transparent opacity-85" />

                      {/* Top Badges */}
                      <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
                        <span className="rounded-full border border-white/15 bg-black/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-100 backdrop-blur-md">
                          {categoryLabel}
                        </span>

                        {work.url && (
                          <a
                            href={work.url}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`${work.title} live link`}
                            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/70 text-zinc-200 backdrop-blur-md transition-colors hover:border-[#ff331f] hover:bg-[#ff331f] hover:text-white"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="text-lg font-bold tracking-tight text-white transition-colors group-hover:text-[#ff4229]">
                            {work.title}
                          </h3>
                          <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#ff331f]" />
                        </div>

                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                          {work.description}
                        </p>
                      </div>

                      {work.tags && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {work.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[10px] font-medium text-zinc-400"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Project Full-Preview Modal */}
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
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 15 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl"
            >
              <button
                onClick={() => setSelectedWork(null)}
                aria-label="Close"
                className="absolute right-4 top-4 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/75 text-white backdrop-blur-md transition-colors hover:bg-white/15"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Scrollable Full-Page Design Preview */}
              <div className="relative max-h-[52vh] w-full overflow-y-auto border-b border-white/10 bg-zinc-950">
                <img
                  src={selectedWork.image}
                  alt={selectedWork.title}
                  className="mx-auto h-auto w-full object-contain"
                />
                <div className="sticky bottom-3 left-0 right-0 flex justify-center pointer-events-none">
                  <span className="rounded-full border border-white/15 bg-black/75 px-3 py-1 text-[10px] font-medium text-zinc-300 backdrop-blur-md">
                    {t.works.scrollHint}
                  </span>
                </div>
              </div>

              <div className="overflow-y-auto p-6 sm:p-8">
                <div className="mb-2 flex items-center gap-2 text-xs font-medium text-[#ff4229]">
                  <span>{t.works.categoryLabels[selectedWork.categoryKey]}</span>
                  <span>·</span>
                  <span>{selectedWork.year}</span>
                </div>

                <h3 className="text-2xl font-bold text-white">{selectedWork.title}</h3>

                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  {selectedWork.description}
                </p>

                {selectedWork.tags && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {selectedWork.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {selectedWork.url && (
                    <a
                      href={selectedWork.url}
                      target="_blank"
                      rel="noreferrer"
                      className="crimson-glow-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white"
                    >
                      <span>{t.works.visitLive}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}

                  <button
                    onClick={() => {
                      const title = selectedWork.title;
                      setSelectedWork(null);
                      onOpenBooking(title);
                    }}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-colors ${
                      selectedWork.url
                        ? 'border border-white/15 bg-white/[0.05] text-white hover:bg-white/10'
                        : 'crimson-glow-btn text-white'
                    }`}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{t.works.orderSimilar}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
