"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  const pct = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <>
      <motion.div
        className="fixed left-0 top-0 bottom-0 w-[2px] z-[9998] origin-top"
        style={{
          scaleY,
          background: "linear-gradient(to bottom, #DEFF9A, rgba(222,255,154,0.3))",
        }}
      />
      <motion.div className="fixed left-[6px] bottom-6 z-[9998] text-[9px] font-bold tracking-widest text-[#DEFF9A]/40 uppercase">
        <motion.span>{pct}</motion.span>
      </motion.div>
    </>
  );
}
