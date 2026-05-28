"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { StaggerChildren } from "@/components/RevealAnimations";

const services = [
  { key: "sitiosCorp", tech: "Next.js + Tailwind + Vercel" },
  { key: "landing", tech: "Next.js + Tailwind + Framer" },
  { key: "catalogos", tech: "Next.js + TypeScript + Supabase" },
  { key: "redes", tech: "Next.js + 301 Redirects + SEO" },
  { key: "seo", tech: "Schema + OG + XML Sitemaps" },
  { key: "deploy", tech: "Vercel + GitHub CI/CD + DNS" },
];

export default function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const { t } = useI18n();

  return (
    <section ref={ref} className="relative w-full min-h-screen flex items-center snap-start overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#DEFF9A]/[0.01] to-transparent" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full relative z-10">
        <motion.div style={{ y }} className="space-y-16">
          <StaggerChildren stagger={0.08} delay={0} margin="-80px">
            <span className="text-[10px] font-black tracking-[0.3em] text-[#DEFF9A] uppercase border border-[#DEFF9A]/30 px-3 py-1.5 inline-block">
              {t("services.tag" as any)}
            </span>
            <h2
              className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[0.95] max-w-2xl"
              style={{ fontFamily: "var(--font-urbanist)" }}
            >
              {t("services.title" as any)}
              <span className="text-gradient-acid">{t("services.titleAccent" as any)}</span>
            </h2>
            <p className="text-base text-zinc-500 max-w-xl">
              {t("services.desc" as any)}
            </p>
          </StaggerChildren>

          <motion.div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((svc, i) => (
              <motion.div
                key={svc.key}
                className="group p-6 border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] hover:border-[#DEFF9A]/20 transition-all"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
              >
                <motion.span
                  className="text-3xl text-zinc-700 group-hover:text-[#DEFF9A]/30 transition-colors font-mono"
                  whileHover={{ scale: 1.1 }}
                >
                  {String(i + 1).padStart(2, "0")}
                </motion.span>
                <h3 className="mt-4 text-base font-bold text-white group-hover:text-[#DEFF9A] transition-colors">
                  {t(`services.${svc.key}` as any)}
                </h3>
                <p className="mt-2 text-sm text-zinc-500 leading-relaxed">
                  {t(`services.${svc.key}Desc` as any)}
                </p>
                <div className="mt-4 pt-3 border-t border-white/5">
                  <span className="text-[10px] text-zinc-700 font-mono">{svc.tech}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="text-center p-8 border border-white/5 bg-white/[0.02]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              {t("services.noVes" as any)}
            </h3>
            <p className="mt-2 text-sm text-zinc-500 max-w-md mx-auto">
              {t("services.noVesDesc" as any)}
            </p>
            <Link href="/contact" data-magnetic className="btn-acid text-[10px] px-6 py-3 mt-5 inline-flex">
              {t("services.hablemos" as any)}
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
