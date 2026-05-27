"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const revealUp = (delay = 0) => ({
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as const },
});

const revealScale = (delay = 0) => ({
  initial: { opacity: 0, scale: 0.92 },
  whileInView: { opacity: 1, scale: 1 },
  transition: { duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] as const },
  viewport: { once: true, margin: "-80px" },
});

function SectionLabel({ children }: { children: string }) {
  return (
    <motion.span
      className="text-[10px] font-black tracking-[0.3em] text-gold uppercase border border-gold/20 px-3 py-1.5 inline-block"
      {...revealUp(0)}
    >
      {children}
    </motion.span>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <motion.h2
      className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mt-6"
      {...revealUp(0.1)}
    >
      {children}
    </motion.h2>
  );
}

function AnimatedCounter({ end, suffix = "" }: { end: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.5 }}
    >
      <motion.span
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
      >
        <CountUp start={0} end={end} inView={isInView} />
        {suffix}
      </motion.span>
    </motion.span>
  );
}

function CountUp({ start, end, inView }: { start: number; end: number; inView: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const count = useRef(0);

  if (inView && typeof window !== "undefined") {
    const duration = 1500;
    const startTime = Date.now();
    const step = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      count.current = Math.floor(start + (end - start) * eased);
      if (ref.current) ref.current.textContent = String(count.current);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  return <span ref={ref}>0</span>;
}

function FloatingOrbs() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <motion.div
        className="absolute top-1/4 left-1/5 w-72 h-72 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(212,160,23,0.08) 0%, transparent 70%)",
        }}
        animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/3 right-1/5 w-96 h-96 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(212,160,23,0.05) 0%, transparent 70%)",
        }}
        animate={{ y: [0, 15, 0], x: [0, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      <motion.div
        className="absolute top-3/4 left-1/3 w-48 h-48 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%)",
        }}
        animate={{ y: [0, -12, 0], x: [0, -8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
    </div>
  );
}

function HeroSection() {
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 800], [0, 200]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 0.95]);

  return (
    <motion.section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ opacity, scale }}
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0a0a0a] to-[#0d0d0d]" />
        <motion.div
          className="absolute inset-0 opacity-[0.04]"
          style={{ y: parallaxY }}
        >
          <svg className="w-full h-full" viewBox="0 0 1440 900" preserveAspectRatio="none">
            <line x1="-100" y1="900" x2="720" y2="100" stroke="#d4a017" strokeWidth="1.5" />
            <line x1="1540" y1="900" x2="720" y2="100" stroke="#d4a017" strokeWidth="1.5" />
            <line x1="200" y1="900" x2="720" y2="250" stroke="#d4a017" strokeWidth="0.5" />
            <line x1="1240" y1="900" x2="720" y2="250" stroke="#d4a017" strokeWidth="0.5" />
          </svg>
        </motion.div>
        <FloatingOrbs />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
          >
            <SectionLabel>Desarrollador Web Freelance</SectionLabel>
          </motion.div>

          <motion.h1
            className="mt-8 text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight leading-[0.95]"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] as const }}
          >
            <span className="text-gradient-gold">Experiencias</span>
            <br />
            <span className="text-gradient-white">Digitales</span>
          </motion.h1>

          <motion.p
            className="mt-6 text-base sm:text-lg text-zinc-400 max-w-xl font-medium leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
          >
            Especializado en Next.js, TypeScript y Tailwind CSS. Construyo sitios web cinematográficos, ultrarrápidos y diseñados para convertir.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-col sm:flex-row items-start gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] as const }}
          >
            <Link href="/projects" className="btn-apple floating">
              Ver Proyectos
            </Link>
            <Link href="/contact" className="btn-outline-apple">
              Contáctame
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="mt-16 grid grid-cols-3 gap-8 max-w-md"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
        >
          {[
            { label: "Proyectos", end: 1 },
            { label: "Clientes", end: 1 },
            { label: "Commits", end: 68 },
          ].map((stat) => (
            <div key={stat.label}>
              <motion.div
                className="text-3xl sm:text-4xl font-black text-gold"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <AnimatedCounter end={stat.end} />
              </motion.div>
              <div className="text-[10px] text-zinc-500 font-semibold tracking-wider uppercase mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg className="w-4 h-4 text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </motion.section>
  );
}

function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const projects = [
    {
      title: "GAVICOM SAS",
      desc: "Sitio corporativo y catálogo técnico ferroviario con 47 productos, buscador, SEO completo y despliegue en Vercel.",
      tags: ["Next.js 15", "TypeScript", "Tailwind", "Vercel"],
      href: "/projects/gavicom",
    },
    {
      title: "Tu Proyecto",
      desc: "El próximo gran proyecto. ¿Tienes una idea? Hablemos y la convertimos en realidad.",
      tags: ["Disponible"],
      href: "/contact",
    },
  ];

  return (
    <section ref={ref} className="py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold/[0.02] to-transparent" />
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="mb-16 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
          >
            <SectionLabel>Portafolio</SectionLabel>
          </motion.div>
          <motion.h2
            className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mt-6"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] as const }}
          >
            Trabajo <span className="text-gradient-gold">Reciente</span>
          </motion.h2>
          <motion.p
            className="mt-4 text-zinc-400 leading-relaxed max-w-md"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] as const }}
          >
            Cada proyecto es una experiencia digital única. Hecha un vistazo.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15, ease: [0.16, 1, 0.3, 1] as const }}
            >
              <Link
                href={project.href}
                className="group block glass-card p-8 sm:p-10 h-full"
              >
                <div className="flex items-center gap-2 mb-4">
                  <motion.span
                    className="w-8 h-[1.5px] bg-gold/60"
                    whileHover={{ width: 40 }}
                  />
                  <span className="text-[10px] font-bold tracking-widest text-gold/80 uppercase">
                    {i === 0 ? "Destacado" : "Próximo"}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white group-hover:text-gold transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm text-zinc-400 leading-relaxed max-w-md">
                  {project.desc}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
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
                  className="mt-6 flex items-center gap-2 text-xs font-bold text-gold uppercase tracking-wider"
                  initial={{ opacity: 0, x: -10 }}
                  whileHover={{ opacity: 1, x: 0 }}
                >
                  <span>Ver proyecto</span>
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
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skills = [
    { name: "Next.js", level: 85 },
    { name: "TypeScript", level: 80 },
    { name: "React", level: 85 },
    { name: "Tailwind CSS", level: 90 },
    { name: "Vercel", level: 85 },
    { name: "Git", level: 75 },
  ];

  return (
    <section ref={ref} className="py-32 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
          >
            <SectionLabel>Stack</SectionLabel>
          </motion.div>
          <motion.h2
            className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mt-6"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] as const }}
          >
            Tecnologías <span className="text-gradient-gold">Dominadas</span>
          </motion.h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              className="glass-card p-6"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08, ease: [0.16, 1, 0.3, 1] as const }}
              whileHover={{ scale: 1.02, y: -4 }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-white/80 group-hover:text-gold transition-colors">
                  {skill.name}
                </span>
                <motion.span
                  className="text-xs font-mono text-zinc-500"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  {skill.level}%
                </motion.span>
              </div>
              <div className="h-[2px] bg-white/5 relative overflow-hidden rounded-full">
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full"
                  style={{
                    background: "linear-gradient(90deg, #d4a017, #e8b830)",
                  }}
                  initial={{ width: "0%" }}
                  animate={isInView ? { width: `${skill.level}%` } : {}}
                  transition={{ duration: 1.2, delay: 0.3 + i * 0.1, ease: [0.16, 1, 0.3, 1] as const }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold/[0.03] to-transparent" />
      <FloatingOrbs />
      <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
        <motion.h2
          className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
        >
          ¿Listo para{" "}
          <span className="text-gradient-gold">construir algo grande?</span>
        </motion.h2>
        <motion.p
          className="mt-6 text-zinc-400 leading-relaxed max-w-lg mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] as const }}
        >
          Trabajemos juntos para crear una experiencia digital que impulse tu negocio al siguiente nivel.
        </motion.p>
        <motion.div
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] as const }}
        >
          <Link href="/contact" className="btn-apple floating">
            Iniciar Proyecto
          </Link>
          <Link href="/projects" className="btn-outline-apple">
            Ver Portafolio
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProjectsSection />
      <SkillsSection />
      <CTASection />
    </>
  );
}
