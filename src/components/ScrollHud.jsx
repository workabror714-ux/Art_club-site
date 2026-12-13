import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollHud() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      setPercent(Math.round(v * 100));
    });
  }, [scrollYProgress]);

  return (
    <>
      {/* Top Crimson Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[90] h-[2px] origin-left bg-gradient-to-r from-[#ff331f] via-[#ff7b61] to-white shadow-[0_0_12px_rgba(255,51,31,0.9)]"
      />

      {/* Minimalist Telemetry HUD (inspired by interactive WebGL demos) */}
      <div className="pointer-events-none fixed bottom-5 left-6 z-40 hidden items-center gap-3 font-mono text-[10px] tracking-[0.2em] text-zinc-500 xl:flex">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ff331f]" />
        <span>ARTCLUB.UZ</span>
        <span className="text-zinc-700">//</span>
        <span className="tabular-nums text-zinc-300">{String(percent).padStart(2, '0')}%</span>
      </div>
    </>
  );
}
