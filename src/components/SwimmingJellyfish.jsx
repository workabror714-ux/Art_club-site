import { useEffect } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

/**
 * Living bioluminescent crimson jellyfish ("sakiz oyoq") that swims across the
 * entire website along a graceful S-curve as you scroll, with organic propulsion
 * pulsing, figure-8 drifting, and mouse-reactive parallax.
 */
export function SwimmingJellyfish() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 42,
    damping: 18,
    mass: 1.1,
  });

  // Scroll-driven S-curve swimming path across sections
  const swimX = useTransform(
    smoothProgress,
    [0, 0.22, 0.48, 0.72, 1],
    ['6vw', '-22vw', '24vw', '-18vw', '14vw']
  );
  const swimY = useTransform(
    smoothProgress,
    [0, 0.22, 0.48, 0.72, 1],
    ['4vh', '16vh', '10vh', '22vh', '12vh']
  );
  const swimRotate = useTransform(
    smoothProgress,
    [0, 0.22, 0.48, 0.72, 1],
    [-4, 15, -16, 12, -8]
  );
  const swimScale = useTransform(
    smoothProgress,
    [0, 0.22, 0.48, 0.72, 1],
    [1, 0.76, 0.72, 0.64, 0.72]
  );
  const swimOpacity = useTransform(
    smoothProgress,
    [0, 0.16, 0.45, 0.75, 1],
    [0.92, 0.44, 0.38, 0.3, 0.48]
  );

  // Mouse parallax dodge & tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { stiffness: 45, damping: 18 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 45, damping: 18 });
  const pointerOffsetX = useTransform(smoothMouseX, [-0.5, 0.5], [-28, 28]);
  const pointerOffsetY = useTransform(smoothMouseY, [-0.5, 0.5], [-22, 22]);
  const pointerTilt = useTransform(smoothMouseX, [-0.5, 0.5], [-5, 5]);

  useEffect(() => {
    const onMove = (e) => {
      mouseX.set(e.clientX / window.innerWidth - 0.5);
      mouseY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [mouseX, mouseY]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] flex items-start justify-center overflow-hidden"
    >
      <motion.div
        style={{
          x: swimX,
          y: swimY,
          rotate: swimRotate,
          scale: swimScale,
          opacity: swimOpacity,
        }}
        className="relative mt-10 w-[380px] select-none sm:w-[540px] lg:w-[640px]"
      >
        <motion.div
          style={{ x: pointerOffsetX, y: pointerOffsetY, rotate: pointerTilt }}
        >
          {/* Autonomous Figure-8 Swimming Loop */}
          <motion.div
            animate={{
              x: [0, 26, -18, 14, 0],
              y: [0, -30, -10, -38, 0],
              rotate: [-2.5, 5, -4, 3.5, -2.5],
            }}
            transition={{
              duration: 13,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="relative"
          >
            {/* Pulsing Bioluminescent Aura */}
            <motion.div
              animate={{
                scale: [0.92, 1.14, 0.96, 1.08, 0.92],
                opacity: [0.42, 0.72, 0.48, 0.65, 0.42],
              }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute left-1/2 top-[28%] h-72 w-72 -translate-x-1/2 rounded-full blur-[95px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,46,26,0.5) 0%, rgba(160,12,12,0.2) 55%, rgba(5,5,6,0) 78%)',
              }}
            />

            {/* Organic Bell Contraction & Propulsion */}
            <motion.div
              animate={{
                scaleX: [1, 1.055, 0.955, 1.02, 1],
                scaleY: [1, 0.945, 1.065, 0.985, 1],
              }}
              transition={{
                duration: 4.8,
                repeat: Infinity,
                ease: [0.45, 0, 0.55, 1],
              }}
            >
              <img
                src="/images/hero-jellyfish.jpg"
                alt=""
                className="h-auto w-full object-contain mix-blend-screen [mask-image:radial-gradient(ellipse_at_center,black_46%,transparent_76%)]"
              />
            </motion.div>

            {/* Bioluminescent Trail Bubbles */}
            {[
              { left: '46%', top: '76%', delay: 0, dur: 4.2 },
              { left: '54%', top: '82%', delay: 1.1, dur: 5.0 },
              { left: '42%', top: '68%', delay: 2.0, dur: 4.6 },
              { left: '58%', top: '72%', delay: 0.6, dur: 5.4 },
            ].map((b, idx) => (
              <motion.span
                key={idx}
                style={{ left: b.left, top: b.top }}
                animate={{
                  y: [0, 38, 70],
                  x: [0, idx % 2 === 0 ? -12 : 12, 0],
                  opacity: [0, 0.85, 0],
                  scale: [0.5, 1.15, 0.3],
                }}
                transition={{
                  duration: b.dur,
                  repeat: Infinity,
                  delay: b.delay,
                  ease: 'easeOut',
                }}
                className="absolute h-1.5 w-1.5 rounded-full bg-[#ff4229] shadow-[0_0_12px_rgba(255,51,31,0.95)]"
              />
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
