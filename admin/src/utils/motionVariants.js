// Shared with client — same file, same variants
export const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.3, ease: [0, 0, 0.2, 1] } },
  exit:    { opacity: 0, y: -16, transition: { duration: 0.2 } },
};
export const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};
export const itemVariants = {
  hidden:  { opacity: 0, y: 20, scale: 0.98 },
  visible: { opacity: 1, y: 0,  scale: 1, transition: { duration: 0.35, ease: [0, 0, 0.2, 1] } },
};
export const backdropVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit:    { opacity: 0 },
};
export const modalVariants = {
  initial: { opacity: 0, scale: 0.93, y: 20 },
  animate: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 340, damping: 28 } },
  exit:    { opacity: 0, scale: 0.96, transition: { duration: 0.18 } },
};
export const sidebarVariants = {
  expanded:  { width: 260, transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } },
  collapsed: { width: 64,  transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] } },
};
export const sidebarLabelVariants = {
  expanded:  { opacity: 1, x: 0,   display: 'block', transition: { delay: 0.1, duration: 0.2 } },
  collapsed: { opacity: 0, x: -10, transition: { duration: 0.15 },
    transitionEnd: { display: 'none' } },
};
