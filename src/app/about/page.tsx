"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const stagger = {
  initial: {},
  animate: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function AboutPage() {
  return (
    <motion.div
      className="pt-32 pb-24"
      initial="initial"
      animate="animate"
      variants={stagger}
    >
      <div className="max-w-4xl mx-auto px-6">
        <motion.div className="mb-16" variants={fadeUp}>
          <span className="text-[10px] font-black tracking-[0.3em] text-gold uppercase border border-gold/20 px-3 py-1.5 inline-block">
            Sobre mí
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight mt-6">
            Desarrollador{" "}
            <span className="text-gradient-gold">Web Freelance</span>
          </h1>
        </motion.div>

        <motion.div className="glass-card p-8 sm:p-10 mb-10" variants={fadeUp}>
          <p className="text-zinc-300 leading-relaxed text-base">
            Soy Yazid Martinez, un desarrollador web apasionado por crear experiencias digitales cinematográficas. 
            Especializado en Next.js, TypeScript y Tailwind CSS, transformo ideas en sitios web 
            rápidos, modernos y optimizados para conversión.
          </p>
          <p className="text-zinc-400 leading-relaxed text-base sm:text-lg mt-4">
            Mi enfoque combina diseño UI/UX de alto nivel con desarrollo técnico sólido. 
            Cada proyecto es tratado como una obra única, con atención obsesiva al detalle, 
            al rendimiento y a la experiencia de usuario.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6 mb-10">
          {[
            {
              title: "Stack Principal",
              items: ["Next.js / React", "TypeScript", "Tailwind CSS", "Node.js", "Vercel", "Git / GitHub"],
            },
            {
              title: "Lo que hago",
              items: ["Sitios web corporativos", "Landing pages de alto impacto", "Catálogos técnicos con buscador", "Rediseño y migración web", "SEO técnico completo", "Deploy y mantenimiento"],
            },
          ].map((section, i) => (
            <motion.div key={section.title} className="glass-card p-6" variants={fadeUp}>
              <motion.h3
                className="text-base sm:text-lg font-bold text-white mb-4 flex items-center gap-2"
                whileHover={{ x: 4 }}
              >
                <motion.span
                  className="w-1.5 h-1.5 bg-gold shrink-0"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                />
                {section.title}
              </motion.h3>
              <ul className="space-y-3">
                {section.items.map((item) => (
                  <motion.li
                    key={item}
                    className="text-sm sm:text-base text-zinc-400 flex items-center gap-2"
                    whileHover={{ x: 4, color: "#d4a017" }}
                  >
                    <span className="text-gold">▸</span>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div className="flex flex-col sm:flex-row items-start gap-4" variants={fadeUp}>
          <Link href="/projects" className="btn-apple text-sm px-8 py-4 floating">
            Ver mi trabajo
          </Link>
          <Link href="/contact" className="btn-outline-apple text-sm px-8 py-4">
            Contáctame
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
}
