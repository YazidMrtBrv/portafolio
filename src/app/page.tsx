"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import Link from "next/link";
import ProjectSection from "@/components/ProjectSection";
import ScrollProgress from "@/components/ScrollProgress";
import ServicesSection from "@/components/ServicesSection";
import { RevealWords, StaggerChildren } from "@/components/RevealAnimations";
import { useI18n } from "@/lib/i18n/I18nProvider";

const projects = [
  {
    titleKey: "projects.gavicomTitle",
    subtitleKey: "projects.gavicomSub",
    descKey: "projects.gavicomDesc",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    image: "/gavicom-preview.jpg",
    href: "https://gavicom-web.vercel.app",
  },
  {
    titleKey: "projects.portafolioTitle",
    subtitleKey: "projects.portafolioSub",
    descKey: "projects.portafolioDesc",
    tags: ["Next.js", "Lenis", "Framer Motion", "3D Parallax"],
    image: "/portafolio-preview.jpg",
    href: "/",
  },
  {
    titleKey: "projects.fitfocusTitle",
    subtitleKey: "projects.fitfocusSub",
    descKey: "projects.fitfocusDesc",
    tags: ["Next.js", "JavaScript", "Tailwind CSS", "Framer Motion"],
    image: "/fitfocus-preview.jpg",
    href: "/projects/fitfocus",
    ideaRepentina: true,
  },
];

function BgLayer({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  const bg = useTransform(
    scrollYProgress,
    [0, 0.2, 0.4, 0.6, 0.8, 1],
    [
      "rgba(0,0,0,0)",
      "rgba(222,255,154,0.015)",
      "rgba(0,0,0,0)",
      "rgba(222,255,154,0.01)",
      "rgba(222,255,154,0.02)",
      "rgba(0,0,0,0)",
    ]
  );

  return (
    <motion.div
      className="fixed inset-0 z-[-1] pointer-events-none"
      style={{ backgroundColor: bg }}
    />
  );
}

function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 600], [1, 0]);
  const scale = useTransform(scrollY, [0, 600], [1, 0.9]);
  const y = useTransform(scrollY, [0, 600], [0, -80]);
  const { t } = useI18n();

  return (
    <motion.section
      ref={ref}
      className="relative w-full min-h-screen flex items-center snap-start overflow-hidden bg-black"
      style={{ opacity }}
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-[#050505]" />
        <motion.div
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(222,255,154,0.05) 0%, transparent 60%)",
            y,
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(222,255,154,0.03) 0%, transparent 60%)",
            y: useTransform(scrollY, [0, 600], [0, -40]),
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
        <motion.div
          className="max-w-4xl"
          style={{ scale }}
        >
          <motion.span
            className="text-[10px] font-black tracking-[0.3em] text-[#DEFF9A] uppercase border border-[#DEFF9A]/30 px-3 py-1.5 inline-block"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {t("hero.tag" as any)}
          </motion.span>

          <motion.h1
            className="mt-8 text-6xl sm:text-7xl lg:text-8xl font-black tracking-tight leading-[0.9]"
            style={{ fontFamily: "var(--font-urbanist)" }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <span>{t("hero.title1" as any)}</span>
            <br />
            <span className="text-gradient-acid">{t("hero.title2" as any)}</span>
          </motion.h1>

          <RevealWords
            text={t("hero.desc" as any)}
            className="mt-6 text-base sm:text-lg text-zinc-500 max-w-xl font-medium leading-relaxed"
          />

          <motion.div
            className="mt-10 flex flex-col sm:flex-row items-start gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <a href="#proyectos" data-magnetic className="btn-acid">
              {t("hero.verProyectos" as any)}
            </a>
            <a href="https://wa.me/573017277888" target="_blank" rel="noopener noreferrer" data-magnetic className="btn-outline-acid">
              {t("hero.contactame" as any)}
            </a>
          </motion.div>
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
  const { t } = useI18n();

  return (
    <section id="proyectos">
      {projects.map((project, i) => {
        const p = {
          ...project,
          title: t(project.titleKey as any),
          subtitle: t(project.subtitleKey as any),
          description: t(project.descKey as any),
        };
        return <ProjectSection key={project.titleKey} project={p} index={i} />;
      })}
    </section>
  );
}

function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const { t } = useI18n();

  return (
    <section ref={ref} className="relative w-full min-h-screen flex items-center snap-start overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#DEFF9A]/[0.02] to-transparent" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div className="space-y-6" style={{ y }}>
            <StaggerChildren stagger={0.08} delay={0} margin="-80px">
              <span className="text-[10px] font-black tracking-[0.3em] text-[#DEFF9A] uppercase border border-[#DEFF9A]/30 px-3 py-1.5 inline-block">
                {t("about.tag" as any)}
              </span>
              <h2
                className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[0.95]"
                style={{ fontFamily: "var(--font-urbanist)" }}
              >
                {t("about.title" as any)}
                <span className="text-gradient-acid">{t("about.titleAccent" as any)}</span>
              </h2>
              <p className="text-base text-zinc-400 leading-relaxed">
                {t("about.desc" as any)}
              </p>
              <motion.div className="flex flex-wrap gap-2 pt-4">
                <StaggerChildren stagger={0.04} delay={0.2} margin="-40px">
                  {["Next.js", "React", "TypeScript", "Tailwind", "Framer Motion", "Vercel"].map((skill) => (
                    <span
                      key={skill}
                      className="text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 bg-white/5 text-zinc-400 border border-white/10"
                    >
                      {skill}
                    </span>
                  ))}
                </StaggerChildren>
              </motion.div>
              <div className="pt-4">
                <a href="/about" data-magnetic className="btn-acid">
                  {t("about.masSobreMi" as any)}
                </a>
              </div>
            </StaggerChildren>
          </motion.div>

          <motion.div
            className="hidden lg:flex flex-col items-center justify-center relative"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className="relative w-[280px] group"
              style={{ perspective: 1200 }}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.div
                className="relative bg-zinc-900/80 border border-white/10 p-2 overflow-hidden"
                whileHover={{ borderColor: "rgba(222,255,154,0.3)" }}
                transition={{ duration: 0.3 }}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const x = (e.clientX - rect.left) / rect.width - 0.5;
                  const y = (e.clientY - rect.top) / rect.height - 0.5;
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.transform = "rotateY(0deg) rotateX(0deg)";
                }}
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-[#DEFF9A]/20 via-transparent to-[#DEFF9A]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl" />
                <div className="relative">
                  <img
                    src="/foto.jpg"
                    alt="Yazid Martinez"
                    className="w-full h-[280px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-out">
                    <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#DEFF9A]">
                      Yazid Martinez
                    </span>
                  </div>
                </div>
              </motion.div>
              <div className="absolute -bottom-2 left-4 right-4 h-4 bg-black/40 blur-xl -z-10 rounded-full" />
            </motion.div>
            <motion.p
              className="mt-4 text-[9px] text-zinc-700 font-mono tracking-wider"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              Yazid Martinez — 2026
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  const { t } = useI18n();

  return (
    <section className="relative w-full min-h-screen flex items-center snap-start">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#DEFF9A]/[0.03] to-black" />

      <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
        <StaggerChildren stagger={0.1} delay={0} margin="-80px">
          <h2
            className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[0.95]"
            style={{ fontFamily: "var(--font-urbanist)" }}
          >
            {t("cta.title" as any)}
            <span className="text-gradient-acid">{t("cta.titleAccent" as any)}</span>
          </h2>
          <p className="mt-6 text-base sm:text-lg text-zinc-500 max-w-lg mx-auto">
            {t("cta.desc" as any)}
          </p>
          <motion.div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="https://wa.me/573017277888" target="_blank" rel="noopener noreferrer" data-magnetic className="btn-acid">
              {t("cta.iniciar" as any)}
            </a>
            <Link href="/projects" data-magnetic className="btn-outline-acid">
              {t("cta.verPortafolio" as any)}
            </Link>
          </motion.div>
        </StaggerChildren>
      </div>
    </section>
  );
}

export default function Home() {
  const { scrollYProgress } = useScroll();

  return (
    <>
      <ScrollProgress />
      <BgLayer scrollYProgress={scrollYProgress} />
      <HeroSection />
      <ProjectsSection />
      <AboutSection />
      <ServicesSection />
      <CTASection />
    </>
  );
}
