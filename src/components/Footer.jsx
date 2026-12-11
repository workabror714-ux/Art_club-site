import { motion } from 'framer-motion';
import { ArrowUpRight, Instagram, Send, Palette } from 'lucide-react';

export function Footer({ t, onOpenBooking }) {
  return (
    <footer id="contact" className="relative overflow-hidden bg-[#050506] pt-12 pb-10">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        {/* Crimson CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass-panel-crimson relative overflow-hidden rounded-3xl p-8 text-center sm:p-14"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-56 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff331f]/30 blur-[90px]"
          />
          <div className="relative z-10 mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
              {t.footer.ctaTitle}
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm text-zinc-300">{t.footer.ctaSubtitle}</p>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onOpenBooking()}
              className="crimson-glow-btn mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white"
            >
              <span>{t.footer.ctaButton}</span>
              <ArrowUpRight className="h-4 w-4" />
            </motion.button>
          </div>
        </motion.div>

        {/* Bottom Copyright & Social Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-zinc-500 sm:flex-row">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff331f]" />
            <span className="font-semibold text-zinc-300">{t.brand}</span>
            <span>·</span>
            <span>{t.footer.rights}</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden text-zinc-500 sm:inline">{t.footer.madeWith}</span>
            <div className="flex items-center gap-2">
              {[Instagram, Send, Palette].map((Icon, i) => (
                <a
                  key={i}
                  href="#home"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors hover:border-[#ff331f]/50 hover:text-white"
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
