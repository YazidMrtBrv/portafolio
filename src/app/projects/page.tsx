"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const stagger = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const projects = [
  {
    title: "GAVICOM SAS",
    category: "Sitio Corporativo",
    desc: "Rediseño completo de sitio web corporativo y catálogo técnico para distribuidor ferroviario colombiano. Incluye 47 productos con buscador, lightbox, formulario WhatsApp, SEO completo y despliegue en Vercel.",
    tags: ["Next.js 15", "TypeScript", "Tailwind CSS", "Vercel"],
    href: "/projects/gavicom",
  },
  {
    title: "FitFocus",
    category: "SaaS",
    desc: "Plataforma de gestión para entrenadores independientes. Control de alumnos, rutinas semanales, estado de pagos y panel administrativo con persistencia local. Diseño oscuro con acentos dorados.",
    tags: ["Next.js 16", "JavaScript", "Tailwind CSS", "Framer Motion"],
    href: "/projects/fitfocus",
  },
];

export default function ProjectsPage() {
  return (
    <motion.div
      className="pt-32 pb-24"
      initial="initial"
      animate="animate"
      variants={stagger}
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.div className="mb-16 max-w-2xl" variants={fadeUp}>
          <span className="text-[10px] font-black tracking-[0.3em] text-gold uppercase border border-gold/20 px-3 py-1.5 inline-block">
            Portafolio
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight mt-6">
            Proyectos{" "}
            <span className="text-gradient-gold">Realizados</span>
          </h1>
          <p className="mt-4 text-zinc-400 leading-relaxed">
            Cada línea de código cuenta una historia. Estos son los proyectos que he construido.
          </p>
        </motion.div>

        <motion.div className="space-y-8" variants={stagger}>
          {projects.map((project, i) => (
            <motion.div key={project.title} variants={fadeUp}>
              <Link
                href={project.href}
                className="group block glass-card p-8 sm:p-10"
              >
                <div className="flex items-center gap-3 mb-3">
                  <motion.span
                    className="text-[9px] font-black tracking-widest text-gold uppercase border border-gold/20 px-2 py-1"
                    whileHover={{ scale: 1.05 }}
                  >
                    Destacado
                  </motion.span>
                  <span className="text-[10px] text-zinc-500 font-medium uppercase tracking-wider">
                    {project.category}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-white group-hover:text-gold transition-colors duration-300">
                  {project.title}
                </h2>
                <p className="mt-3 text-sm text-zinc-400 leading-relaxed max-w-2xl">
                  {project.desc}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 bg-white/5 text-zinc-400 border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <motion.div
                  className="mt-5 flex items-center gap-2 text-xs font-bold text-gold uppercase tracking-wider"
                  initial={{ opacity: 0, x: -10 }}
                  whileHover={{ opacity: 1, x: 0 }}
                >
                  <span>Ver caso de estudio</span>
                  <motion.svg
                    className="w-4 h-4"
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </motion.svg>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
