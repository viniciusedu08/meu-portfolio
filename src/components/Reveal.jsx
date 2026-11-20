import { motion } from 'framer-motion'

// Wrapper simples para animar a entrada de elementos ao aparecerem na viewport.
export default function Reveal({ children, delay = 0, y = 10, className }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
