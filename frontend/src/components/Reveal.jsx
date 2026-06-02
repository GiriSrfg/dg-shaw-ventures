import { motion } from "framer-motion";

// A drop-in wrapper that fades + rises into view once.
// Usage: <Reveal as="section" delay={0.1}>...</Reveal>
export default function Reveal({
  as = "div",
  children,
  delay = 0,
  y = 26,
  className = "",
  once = true,
  ...rest
}) {
  const MotionTag = motion[as] || motion.div;
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "-12% 0px -12% 0px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
