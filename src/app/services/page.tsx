"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const stagger = {
  initial: {},
  animate: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const services = [
  {
    title: "Sitios Corporativos",
    desc: "Presencia web profesional con diseño cinematográfico, SEO integrado y experiencia de usuario premium.",
    tech: "Next.js + Tailwind + Vercel",
  },
  {
    title: "Landing Pages",
    desc: "Páginas de alto impacto diseñadas para convertir visitantes en clientes. Rápidas, modernas y responsivas.",
    tech: "Next.js + Tailwind + Framer Motion",
  },
  {
    title: "Catálogos Técnicos",
    desc: "Catálogos digitales con buscador, filtros, lightbox de imágenes y administración de productos.",
    tech: "Next.js + TypeScript + Supabase",
  },
  {
    title: "Rediseño Web",
    desc: "Transformación de sitios existentes a tecnología moderna con preservación de SEO y URLs.",
    tech: "Next.js + 301 Redirects + SEO",
  },
  {
    title: "SEO Técnico",
    desc: "Configuración completa de metadata, JSON-LD, Open Graph, sitemaps y Google Search Console.",
    tech: "Schema + OG + XML Sitemaps",
  },
  {
    title: "Deploy & DevOps",
    desc: "Despliegue en Vercel con integración continua desde GitHub, dominio personalizado y SSL.",
    tech: "Vercel + GitHub CI/CD + DNS",
  },
];

export default function ServicesPage() {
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
            Servicios
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight mt-6">
            Lo que{" "}
            <span className="text-gradient-gold">ofrezco</span>
          </h1>
          <p className="mt-4 text-zinc-400 leading-relaxed">
            De la idea al deploy. Soluciones web completas con tecnología moderna.
          </p>
        </motion.div>

        <motion.div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5" variants={stagger}>
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              className="glass-card p-8 group"
              variants={fadeUp}
              whileHover={{ y: -6, scale: 1.01 }}
            >
              <motion.span
                className="text-3xl text-zinc-600 group-hover:text-gold/40 transition-colors font-mono"
                whileHover={{ scale: 1.2 }}
              >
                {String(i + 1).padStart(2, "0")}
              </motion.span>
              <h3 className="mt-4 text-lg font-bold text-white group-hover:text-gold transition-colors">
                {service.title}
              </h3>
              <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                {service.desc}
              </p>
              <div className="mt-5 pt-4 border-t border-white/5">
                <span className="text-[10px] text-zinc-600 font-mono">{service.tech}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div className="mt-20 text-center glass-card p-12" variants={fadeUp}>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            ¿No ves lo que necesitas?
          </h2>
          <p className="mt-3 text-zinc-400 max-w-lg mx-auto">
            Cada proyecto es único. Hablemos y encontramos la mejor solución para tu idea.
          </p>
          <Link href="/contact" className="btn-apple text-sm px-8 py-4 mt-6 inline-flex floating">
            Hablemos
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
}
