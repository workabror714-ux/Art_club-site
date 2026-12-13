import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Sparkles } from 'lucide-react';

export function BookingModal({ isOpen, onClose, t, defaultTrack }) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [track, setTrack] = useState(defaultTrack || t.modal.tracks[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (defaultTrack && t.modal.tracks.includes(defaultTrack)) {
      setTrack(defaultTrack);
    } else if (defaultTrack) {
      setTrack(t.modal.tracks[0]);
      setMessage((prev) => prev || defaultTrack);
    } else {
      setTrack(t.modal.tracks[0]);
    }
  }, [defaultTrack, t]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) return;
    setSubmitted(true);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setContact('');
      setMessage('');
    }, 300);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel-crimson relative w-full max-w-lg overflow-hidden rounded-3xl p-6 sm:p-8"
          >
            <button
              onClick={handleClose}
              aria-label="Close"
              className="absolute right-4 top-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/50 text-zinc-300 transition-colors hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center py-8 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#ff331f]/20 text-[#ff4229]"
                >
                  <CheckCircle2 className="h-9 w-9" />
                </motion.div>
                <h3 className="text-2xl font-bold text-white">{t.modal.successTitle}</h3>
                <p className="mt-2 max-w-sm text-sm text-zinc-300">{t.modal.successDesc}</p>
                <button
                  onClick={handleClose}
                  className="crimson-glow-btn mt-7 cursor-pointer rounded-full px-6 py-2.5 text-xs font-semibold text-white"
                >
                  OK
                </button>
              </motion.div>
            ) : (
              <div>
                <div className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#ff5a36]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{t.brand}</span>
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-white">{t.modal.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{t.modal.subtitle}</p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-[11px] font-medium text-zinc-300">
                        {t.modal.nameLabel}
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.modal.namePlaceholder}
                        className="w-full rounded-xl border border-white/10 bg-black/50 px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-600 focus:border-[#ff331f] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[11px] font-medium text-zinc-300">
                        {t.modal.contactLabel}
                      </label>
                      <input
                        type="text"
                        required
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder={t.modal.contactPlaceholder}
                        className="w-full rounded-xl border border-white/10 bg-black/50 px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-600 focus:border-[#ff331f] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-[11px] font-medium text-zinc-300">
                      {t.modal.trackLabel}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {t.modal.tracks.map((item) => (
                        <button
                          type="button"
                          key={item}
                          onClick={() => setTrack(item)}
                          className={`cursor-pointer rounded-full border px-3 py-1.5 text-[11px] font-medium transition-all ${
                            track === item
                              ? 'border-[#ff331f] bg-[#ff331f]/20 text-white'
                              : 'border-white/10 bg-black/40 text-zinc-400 hover:text-white'
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[11px] font-medium text-zinc-300">
                      {t.modal.messageLabel}
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t.modal.messagePlaceholder}
                      className="w-full resize-none rounded-xl border border-white/10 bg-black/50 px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-600 focus:border-[#ff331f] focus:outline-none"
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="crimson-glow-btn w-full cursor-pointer rounded-full py-3 text-xs font-semibold text-white"
                  >
                    {t.modal.submit}
                  </motion.button>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
