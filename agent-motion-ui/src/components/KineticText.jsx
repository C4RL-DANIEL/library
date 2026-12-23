import { motion } from 'framer-motion';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.03 } },
  hover: { transition: { staggerChildren: 0.02 } },
};

const letter = {
  hidden: { opacity: 0, y: 24, filter: 'blur(10px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    fontWeight: 400,
    transition: { type: 'spring', stiffness: 300, damping: 22 },
  },
  hover: {
    y: -10,
    fontWeight: 780,
    transition: { type: 'spring', stiffness: 500, damping: 14 },
  },
};

export default function KineticText({ text, className }) {
  return (
    <motion.span
      className={className}
      variants={container}
      initial="hidden"
      animate="show"
      whileHover="hover"
      aria-label={text}
      style={{ display: 'block', whiteSpace: 'pre-wrap' }}
    >
      {[...text].map((ch, i) => (
        <motion.span key={i} variants={letter} aria-hidden="true" style={{ display: 'inline-block' }}>
          {ch === ' ' ? '\u00A0' : ch}
        </motion.span>
      ))}
    </motion.span>
  );
}
