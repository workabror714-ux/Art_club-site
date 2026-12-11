import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  animate,
  useMotionValue,
  useSpring,
  useMotionTemplate,
} from 'framer-motion';

/**
 * Counts smoothly from 0 to target value when entering the viewport.
 */
export function AnimatedCounter({ value, suffix = '', duration = 1.8 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

/**
 * Glassmorphic Bento card with mouse-tracking radial crimson spotlight.
 */
export function SpotlightCard({
  children,
  className = '',
  crimson = false,
  onClick,
  delay = 0,
}) {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-300);
    mouseY.set(-300);
  };

  const spotlightBg = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, ${
    crimson ? 'rgba(255, 51, 31, 0.22)' : 'rgba(255, 75, 50, 0.14)'
  }, transparent 75%)`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3, transition: { duration: 0.25 } }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`group relative overflow-hidden rounded-2xl ${
        crimson ? 'glass-panel-crimson' : 'glass-panel'
      } ${className}`}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlightBg }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

/**
 * Animated SVG Sparkline that draws itself on scroll.
 */
export function SparklineChart({ crimson = false }) {
  const pathD = crimson
    ? 'M 2 22 C 16 14, 24 25, 42 15 C 58 6, 70 18, 92 4'
    : 'M 2 20 C 18 24, 30 12, 46 16 C 62 20, 74 8, 92 6';

  return (
    <svg viewBox="0 0 94 28" className="h-7 w-20 overflow-visible" fill="none">
      <defs>
        <linearGradient
          id={crimson ? 'sparkRed' : 'sparkWhite'}
          x1="0"
          y1="0"
          x2="1"
          y2="0"
        >
          <stop offset="0%" stopColor={crimson ? '#ff331f' : '#71717a'} stopOpacity="0.3" />
          <stop offset="100%" stopColor={crimson ? '#ff6b52' : '#ffffff'} stopOpacity="1" />
        </linearGradient>
      </defs>
      <motion.path
        d={pathD}
        stroke={`url(#${crimson ? 'sparkRed' : 'sparkWhite'})`}
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.circle
        cx="92"
        cy={crimson ? 4 : 6}
        r="2.8"
        fill={crimson ? '#ff331f' : '#ffffff'}
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 1.45, type: 'spring' }}
      />
    </svg>
  );
}

/**
 * Bioluminescent floating crimson embers in the background.
 */
const EMBERS = [
  { id: 1, left: '42%', top: '26%', size: 4, dur: 7, delay: 0 },
  { id: 2, left: '56%', top: '18%', size: 3, dur: 9, delay: 1.2 },
  { id: 3, left: '63%', top: '44%', size: 5, dur: 8, delay: 0.6 },
  { id: 4, left: '48%', top: '58%', size: 3, dur: 10, delay: 2.1 },
  { id: 5, left: '35%', top: '65%', size: 4, dur: 8.5, delay: 1.7 },
  { id: 6, left: '69%', top: '31%', size: 3, dur: 7.5, delay: 0.9 },
  { id: 7, left: '52%', top: '74%', size: 4, dur: 11, delay: 2.8 },
  { id: 8, left: '28%', top: '38%', size: 2.5, dur: 9.5, delay: 1.4 },
];

export function FloatingEmbers() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {EMBERS.map((e) => (
        <motion.span
          key={e.id}
          style={{
            left: e.left,
            top: e.top,
            width: e.size,
            height: e.size,
          }}
          className="absolute rounded-full bg-[#ff4229] shadow-[0_0_12px_rgba(255,51,31,0.95)]"
          animate={{
            y: [0, -36, -12, -52, 0],
            x: [0, 14, -10, 8, 0],
            opacity: [0.15, 0.85, 0.45, 0.9, 0.15],
            scale: [0.8, 1.25, 0.9, 1.15, 0.8],
          }}
          transition={{
            duration: e.dur,
            repeat: Infinity,
            delay: e.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

/**
 * Ambient subtle crimson mouse-follower aura for desktop.
 */
export function CursorGlow() {
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const smoothX = useSpring(x, { stiffness: 90, damping: 24 });
  const smoothY = useSpring(y, { stiffness: 90, damping: 24 });

  useEffect(() => {
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-0 hidden h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[110px] md:block"
      style={{
        x: smoothX,
        y: smoothY,
        background:
          'radial-gradient(circle, rgba(255, 51, 31, 0.45) 0%, rgba(255, 51, 31, 0) 70%)',
      }}
    />
  );
}

/**
 * Line-masked text entrance animation.
 */
export function RevealLine({ children, delay = 0, className = '' }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '105%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
