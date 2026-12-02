import { motion, type HTMLMotionProps } from "framer-motion";

/** Fades and lifts its children in the first time they scroll into view. */
const Reveal = ({ delay = 0, y = 30, children, ...rest }: HTMLMotionProps<"div"> & { delay?: number; y?: number }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    {...rest}
  >
    {children}
  </motion.div>
);

export default Reveal;
