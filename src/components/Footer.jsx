import { motion } from 'framer-motion';
import { ArrowUpRight, Send, Phone, Mail, MapPin } from 'lucide-react';

export function Footer({ t, onOpenBooking }) {
  return (
    <footer id="contact" className="relative z-10 overflow-hidden bg-transparent pt-12 pb-10">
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

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => onOpenBooking()}
                className="crimson-glow-btn inline-flex cursor-pointer items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white"
              >
                <span>{t.footer.ctaButton}</span>
                <ArrowUpRight className="h-4 w-4" />
              </motion.button>

              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                href={t.footer.telegram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:border-[#ff331f]/50 hover:bg-white/10"
              >
                <Send className="h-4 w-4 text-[#ff4229]" />
                <span>{t.footer.telegramLabel}</span>
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* Contact Info Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="glass-panel flex items-start gap-3.5 rounded-2xl p-5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#ff331f]/15 text-[#ff4229]">
              <MapPin className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[11px] font-medium text-zinc-400">{t.footer.addressLabel}</p>
              <p className="mt-1 text-sm font-semibold text-white">{t.footer.address}</p>
            </div>
          </div>

          <div className="glass-panel flex items-start gap-3.5 rounded-2xl p-5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#ff331f]/15 text-[#ff4229]">
              <Phone className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[11px] font-medium text-zinc-400">{t.footer.phoneLabel}</p>
              <div className="mt-1 flex flex-col gap-0.5 text-sm font-semibold text-white">
                {t.footer.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="transition-colors hover:text-[#ff4229]"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-panel flex items-start gap-3.5 rounded-2xl p-5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#ff331f]/15 text-[#ff4229]">
              <Mail className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[11px] font-medium text-zinc-400">Email &amp; Telegram</p>
              <div className="mt-1 flex flex-col gap-0.5 text-sm font-semibold text-white">
                <a
                  href={`mailto:${t.footer.email}`}
                  className="transition-colors hover:text-[#ff4229]"
                >
                  {t.footer.email}
                </a>
                <a
                  href={t.footer.telegram}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-medium text-zinc-400 transition-colors hover:text-white"
                >
                  {t.footer.telegramLabel}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Social Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-zinc-500 sm:flex-row">
          <div className="flex items-center gap-3">
            <img src="/artclub-mark.png" alt="ARTCLUB" className="h-5 w-auto object-contain" />
            <span className="font-semibold text-zinc-300">{t.brand}</span>
            <span>·</span>
            <span>{t.footer.rights}</span>
          </div>

          <span className="text-zinc-500">{t.footer.madeWith}</span>
        </div>
      </div>
    </footer>
  );
}
