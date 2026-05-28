"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as const },
});

const stagger = {
  initial: {},
  animate: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

export default function FitFocusCaseStudy() {
  return (
    <motion.div
      className="pt-32 pb-24"
      initial="initial"
      animate="animate"
      variants={stagger}
    >
      <div className="max-w-4xl mx-auto px-6">
        <motion.div variants={fadeUp()}>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs text-zinc-500 hover:text-gold transition-colors mb-8 group"
          >
            <motion.svg
              className="w-4 h-4"
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"
              whileHover={{ x: -3 }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m7-7l-7 7 7 7" />
            </motion.svg>
            Volver a proyectos
          </Link>
        </motion.div>

        <motion.div className="mb-12" variants={fadeUp(0.1)}>
          <span className="text-[10px] font-black tracking-[0.3em] text-gold uppercase border border-gold/20 px-3 py-1.5 inline-block">
            Caso de Estudio
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight mt-6 text-white">
            FitFocus
          </h1>
          <p className="mt-4 text-zinc-400 text-lg">
            Gestión inteligente para entrenadores independientes
          </p>
        </motion.div>

        <motion.div className="glass-card p-8 mb-12" variants={fadeUp(0.2)}>
          <a
            href="https://fitfocus-three.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-apple text-xs px-6 py-3 floating"
          >
            Visitar sitio en vivo
          </a>
        </motion.div>

        <motion.section className="mb-16" variants={fadeUp(0.3)}>
          <h2 className="text-2xl font-black text-white mb-4">Resumen</h2>
          <p className="text-zinc-400 leading-relaxed">
            FitFocus es una plataforma SaaS pensada para entrenadores personales
            independientes que necesitan organizar sus alumnos, rutinas y cobranzas
            sin depender de Excel o papel. Nació como un boceto de fin de semana
            y evolucionó hasta un producto funcional con dashboard,
            calendario semanal de ejercicios y control de pagos.
          </p>
        </motion.section>

        <motion.section className="mb-16" variants={fadeUp(0.4)}>
          <h2 className="text-2xl font-black text-white mb-6">Tecnologías Utilizadas</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              ["Next.js 16", "Última versión con App Router y Turbopack"],
              ["JavaScript", "Código dinámico sin tipado estático"],
              ["Tailwind CSS 4", "Estilizado utility-first con diseño responsive"],
              ["Framer Motion", "Animaciones spring, scroll-reveal y layout"],
              ["Vercel", "Despliegue con integración continua desde GitHub"],
            ].map(([tech, desc], i) => (
              <motion.div
                key={tech}
                className="glass-card p-5"
                variants={fadeUp(0.1 * i)}
              >
                <div className="text-sm font-bold text-white">{tech}</div>
                <div className="text-xs text-zinc-500 mt-1">{desc}</div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section className="mb-16" variants={fadeUp(0.5)}>
          <h2 className="text-2xl font-black text-white mb-6">Características Implementadas</h2>
          <div className="space-y-3">
            {[
              "Landing page con hero animado y orbes pulsantes (verde esmeralda)",
              "Login con validación, spinner y feedback visual",
              "Dashboard con CRUD completo de alumnos (añadir/eliminar)",
              "Calendario semanal de ejercicios por alumno",
              "Control de pagos con toggle Pagado/Pendiente",
              "Persistencia de datos en localStorage",
              "Contadores en vivo: activos, pagados y pendientes",
              "Diseño oscuro con glassmorphism y acentos verde esmeralda",
              "Sistema modular de animaciones (AnimateOnScroll, variants)",
              "Totalmente responsivo (desktop + mobile)",
            ].map((feat, i) => (
              <motion.div
                key={feat}
                className="flex items-start gap-3 text-sm text-zinc-400"
                variants={fadeUp(0.05 * i)}
              >
                <motion.span
                  className="text-gold mt-0.5 shrink-0"
                  whileHover={{ scale: 1.3, rotate: 90 }}
                >
                  ▸
                </motion.span>
                {feat}
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section className="mb-16" variants={fadeUp(0.6)}>
          <h2 className="text-2xl font-black text-white mb-6">Resultados</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              ["3", "Páginas funcionales"],
              ["1", "Semana de desarrollo"],
              ["100%", "Sin dependencias externas"],
            ].map(([num, label], i) => (
              <motion.div
                key={label}
                className="glass-card p-6 text-center"
                variants={fadeUp(0.1 * i)}
                whileHover={{ scale: 1.03, y: -4 }}
              >
                <div className="text-3xl font-black text-gold">{num}</div>
                <div className="text-xs text-zinc-500 mt-1 uppercase tracking-wider">{label}</div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section className="mb-16" variants={fadeUp(0.7)}>
          <h2 className="text-2xl font-black text-white mb-6">Capturas</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { label: "Landing", desc: "Hero con CTA y orbes animados" },
              { label: "Login", desc: "Acceso con glassmorphism" },
              { label: "Dashboard", desc: "Gestión de alumnos y pagos" },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                className="glass-card p-6 text-center aspect-video flex flex-col items-center justify-center"
                variants={fadeUp(0.1 * i)}
              >
                <div className="text-4xl mb-3">
                  {i === 0 ? "💪" : i === 1 ? "🔐" : "📊"}
                </div>
                <div className="text-sm font-bold text-white">{s.label}</div>
                <div className="text-xs text-zinc-500 mt-1">{s.desc}</div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.div className="text-center glass-card p-12" variants={fadeUp(0.8)}>
          <h3 className="text-2xl font-black text-white mb-4">¿Quieres un proyecto similar?</h3>
          <p className="text-zinc-400 mb-6">Hablemos y construyamos algo increíble juntos.</p>
          <Link href="/contact" className="btn-apple text-sm px-8 py-4 floating">
            Contáctame
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
}
