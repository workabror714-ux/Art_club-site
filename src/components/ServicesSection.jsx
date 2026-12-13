import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export function ServicesSection({ t, onSelectTrack }) {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="services" className="relative bg-transparent py-12 sm:py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        {/* Large Rounded Translucent Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-b from-[#17171b]/80 via-[#111114]/82 to-[#0a0a0c]/88 p-6 backdrop-blur-xl sm:p-12 lg:p-14"
        >
          {/* Subtle top ambient highlight */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Heading Column */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-900 shadow">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ff331f]" />
                  <span>{t.services.badge}</span>
                </div>

                <h2 className="text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">
                  {t.services.titleLine1}
                  <br />
                  <span className="text-zinc-200">{t.services.titleLine2}</span>
                </h2>

                <p className="mt-5 max-w-sm text-sm leading-relaxed text-zinc-400">
                  {t.services.description}
                </p>
              </div>

              {/* Interactive progress indicator */}
              <div className="mt-8 hidden items-center gap-2 lg:flex">
                {t.services.items.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveIdx(idx)}
                    className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                      activeIdx === idx
                        ? 'w-10 bg-[#ff331f] shadow-[0_0_10px_#ff331f]'
                        : 'w-4 bg-white/15 hover:bg-white/30'
                    }`}
                    aria-label={item.title}
                  />
                ))}
              </div>
            </div>

            {/* Right Interactive Service Cards Stack */}
            <div className="flex flex-col gap-4 lg:col-span-7">
              {t.services.items.map((service, idx) => {
                const isActive = activeIdx === idx;
                return (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ delay: idx * 0.08, duration: 0.6 }}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => onSelectTrack(service.title)}
                    className={`group relative cursor-pointer overflow-hidden rounded-2xl border p-6 transition-all duration-300 sm:p-7 ${
                      isActive
                        ? 'border-[#ff331f]/40 bg-gradient-to-b from-[#231b1c]/90 to-[#0e0e11]/95 shadow-[0_12px_40px_rgba(255,51,31,0.12)]'
                        : 'border-white/10 bg-[#121216]/75 hover:border-white/20'
                    }`}
                  >
                    {/* Top soft radial glow on active card */}
                    {isActive && (
                      <motion.div
                        layoutId="serviceGlow"
                        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.14),transparent_70%)]"
                      />
                    )}

                    <div className="relative z-10">
                      <div className="mb-3 flex items-start justify-between gap-4">
                        <h3 className="text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-white sm:text-2xl">
                          {service.title}
                        </h3>
                        <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
                          <span className="text-[#ff4229]">{service.id}</span>
                          <span className="text-zinc-600">/</span>
                          <span>04</span>
                          <ArrowUpRight className="ml-1 h-4 w-4 text-zinc-500 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#ff331f]" />
                        </div>
                      </div>

                      <p className="mb-5 max-w-lg text-sm leading-relaxed text-zinc-400">
                        {service.subtitle}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {service.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/10 bg-black/45 px-3 py-1 text-[11px] font-medium text-zinc-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
