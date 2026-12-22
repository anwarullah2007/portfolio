import { motion } from 'motion/react';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export const fadeUpVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.48,
      delay,
      ease: EDITORIAL_EASE,
    },
  }),
};

export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      variants={fadeUpVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      custom={delay}
      className={className}
    >
      {children}
    </motion.div>
  );
}
