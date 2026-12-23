import { motion, AnimatePresence } from 'framer-motion';

export default function AgentCursor({ controller }) {
  const { x, y, pressed, ripple } = controller;

  return (
    <>
      <motion.div aria-hidden="true" style={{ position: 'fixed', left: 0, top: 0, x, y, pointerEvents: 'none', zIndex: 100 }}>
        <motion.svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          animate={{ scale: pressed ? 0.8 : 1 }}
          transition={{ type: 'spring', stiffness: 600, damping: 28 }}
          style={{ display: 'block', transform: 'translate(-3px, -2px)', filter: 'drop-shadow(0 4px 10px rgba(0,0,0,0.3))' }}
        >
          <path
            d="M3 2 L3 19 L8 14.5 L11.2 21.5 L14 20.3 L10.9 13.4 L17.5 13.4 Z"
            fill="var(--accent)"
            stroke="#fff"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </motion.svg>
      </motion.div>

      <AnimatePresence>
        {ripple && (
          <motion.div
            key={ripple.key}
            aria-hidden="true"
            initial={{ scale: 0, opacity: 0.6 }}
            animate={{ scale: 3, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            style={{
              position: 'fixed',
              left: ripple.x - 20,
              top: ripple.y - 20,
              width: 40,
              height: 40,
              borderRadius: '50%',
              border: '2px solid var(--accent)',
              pointerEvents: 'none',
              zIndex: 99,
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
}
