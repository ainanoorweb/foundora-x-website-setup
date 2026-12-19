"use client";

import { motion } from "framer-motion";

const shapes = [
  <motion.circle key="a" cx="20" cy="20" r="10" fill="none" stroke="var(--accent-2)" strokeWidth="1.5" animate={{ r: [8, 12, 8] }} transition={{ duration: 3, repeat: Infinity }} />,
  <motion.rect key="b" x="11" y="11" width="18" height="18" fill="none" stroke="var(--gold)" strokeWidth="1.5" animate={{ rotate: [0, 90] }} style={{ originX: "20px", originY: "20px" }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} />,
  <motion.g key="c" animate={{ x: [-2, 2, -2] }} transition={{ duration: 3, repeat: Infinity }}><circle cx="16" cy="20" r="7" fill="none" stroke="var(--accent)" strokeWidth="1.5" /><circle cx="24" cy="20" r="7" fill="none" stroke="var(--accent-2)" strokeWidth="1.5" /></motion.g>,
  <motion.path key="d" d="M12 21l5 5 11-12" fill="none" stroke="var(--accent-2)" strokeWidth="2" strokeLinecap="round" animate={{ pathLength: [0, 1, 1] }} transition={{ duration: 2.4, repeat: Infinity }} />,
  <motion.path key="e" d="M22 8 12 22h7l-2 10 11-15h-7z" fill="none" stroke="var(--gold)" strokeWidth="1.5" strokeLinejoin="round" animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1.6, repeat: Infinity }} />,
];

export function ValueIcon({ i }: { i: number }) {
  return <svg viewBox="0 0 40 40" className="h-12 w-12" aria-hidden>{shapes[i % shapes.length]}</svg>;
}
