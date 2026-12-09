'use client';

import { motion } from 'framer-motion';

// template.jsx пересоздаётся при каждом переходе между страницами,
// а шапка и подвал из layout.jsx остаются на месте — без перезагрузки.
export default function Template({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.main>
  );
}
