import { useScroll, useTransform, useReducedMotion } from "framer-motion";

/**
 * Returns a motion value that moves on scroll for a parallax effect.
 * @param {React.RefObject} ref - element to track
 * @param {number} distance - px to travel across the element's scroll range
 */
export function useParallax(ref, distance = 60) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  // If user prefers reduced motion, don't move.
  return useTransform(scrollYProgress, [0, 1], [reduce ? 0 : distance, reduce ? 0 : -distance]);
}
