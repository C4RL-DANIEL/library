import { motion } from 'framer-motion';

const shapes = [
  'M50 10 C75 5 95 30 90 55 C85 80 60 95 40 90 C15 85 5 60 12 38 C18 18 30 14 50 10 Z',
  'M50 14 C80 12 90 40 84 60 C78 84 56 88 40 84 C20 80 10 62 16 40 C22 20 36 16 50 14 Z',
  'M46 8 C72 10 96 34 88 60 C82 82 62 96 42 88 C18 80 4 58 14 34 C22 14 30 6 46 8 Z',
];

// SVG blob that morphs between shapes and spins while an agent is busy.
export default function Orb({ active = false, size = 120 }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      animate={{ rotate: active ? 360 : 0, scale: active ? [1, 1.06, 1] : 1 }}
      transition={{
        rotate: { duration: 8, repeat: active ? Infinity : 0, ease: 'linear' },
        scale: { duration: 2, repeat: active ? Infinity : 0 },
      }}
    >
      <defs>
        <linearGradient id="orbGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--accent)" />
          <stop offset="1" stopColor="#ff7ab6" />
        </linearGradient>
      </defs>
      <motion.path
        fill="url(#orbGradient)"
        animate={{ d: shapes }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.svg>
  );
}
