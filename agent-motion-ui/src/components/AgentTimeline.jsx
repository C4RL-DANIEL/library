import { AnimatePresence, motion } from 'framer-motion';

export default function AgentTimeline({ steps }) {
  return (
    <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 8 }}>
      <AnimatePresence initial={false}>
        {steps.length === 0 && (
          <motion.li key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ color: 'var(--muted)', fontSize: 14 }}>
            No actions yet.
          </motion.li>
        )}
        {steps.map((s) => (
          <motion.li
            key={s.id}
            layout
            initial={{ opacity: 0, x: -16, filter: 'blur(4px)' }}
            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '10px 12px', border: '1px solid var(--line)', borderRadius: 12, background: 'var(--bg)',
            }}
          >
            <motion.span
              animate={{
                scale: s.status === 'done' ? [0.6, 1] : 1,
                background: s.status === 'failed' ? 'var(--bad)' : s.status === 'done' ? 'var(--ok)' : 'var(--accent)',
              }}
              style={{ width: 10, height: 10, borderRadius: '50%', flex: 'none' }}
            />
            <span style={{ flex: 1, fontSize: 14, fontFamily: 'ui-monospace, monospace' }}>{s.label}</span>
            <span style={{ fontSize: 12, color: 'var(--muted)' }}>{s.status}</span>
          </motion.li>
        ))}
      </AnimatePresence>
    </ol>
  );
}
