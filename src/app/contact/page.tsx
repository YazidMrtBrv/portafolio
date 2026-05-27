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

export default function ContactPage() {
  return (
    <motion.div
      className="pt-32 pb-24"
      initial="initial"
      animate="animate"
      variants={stagger}
    >
      <div className="max-w-4xl mx-auto px-6">
        <motion.div className="mb-16 max-w-2xl" variants={fadeUp}>
          <span className="text-[10px] font-black tracking-[0.3em] text-gold uppercase border border-gold/20 px-3 py-1.5 inline-block">
            Contacto
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight mt-6">
            Trabajemos{" "}
            <span className="text-gradient-gold">juntos</span>
          </h1>
          <p className="mt-4 text-zinc-400 leading-relaxed">
            ¿Tienes un proyecto en mente? Cuéntame tu idea y te daré una propuesta sin compromiso.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div className="glass-card p-8" variants={fadeUp}>
            <h2 className="text-lg font-bold text-white mb-6">Envíame un mensaje</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const name = (form.elements.namedItem("name") as HTMLInputElement).value;
                const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value;
window.open(
                  `https://wa.me/573028385827?text=${encodeURIComponent(`Hola, soy ${name}. ${message}`)}`,
                  "_blank"
                );
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-[11px] font-bold text-zinc-500 uppercase tracking-wider mb-1.5">
                  Nombre *
                </label>
                <motion.input
                  type="text"
                  name="name"
                  required
                  placeholder="Tu nombre"
                  className="w-full px-4 py-3 bg-black/50 border border-white/10 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-gold/40 transition-colors rounded-xl"
                  whileFocus={{ scale: 1.01, borderColor: "rgba(212,160,23,0.4)" }}
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-zinc-500 uppercase tracking-wider mb-1.5">
                  Mensaje *
                </label>
                <motion.textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="Cuéntame sobre tu proyecto..."
                  className="w-full px-4 py-3 bg-black/50 border border-white/10 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-gold/40 transition-colors resize-none rounded-xl"
                  whileFocus={{ scale: 1.01, borderColor: "rgba(212,160,23,0.4)" }}
                />
              </div>
              <motion.button
                type="submit"
                className="btn-apple w-full px-6 py-4 text-sm"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Enviar por WhatsApp
              </motion.button>
            </form>
          </motion.div>

          <motion.div className="space-y-4" variants={stagger}>
            <motion.div variants={fadeUp} whileHover={{ x: 6 }}>
              <a
                href="https://wa.me/573028385827"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card p-6 flex items-center gap-4 group"
              >
                <motion.div
                  className="w-10 h-10 flex items-center justify-center bg-gold/10 group-hover:bg-gold/20 transition-colors rounded-xl"
                  whileHover={{ rotate: 10 }}
                >
                  <svg className="w-5 h-5 text-gold" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </motion.div>
                <div>
                  <div className="text-sm font-bold text-white">WhatsApp</div>
                  <div className="text-xs text-zinc-500">Respondo al instante</div>
                </div>
              </a>
            </motion.div>

            <motion.div className="glass-card p-6 flex items-center gap-4" variants={fadeUp}>
              <motion.div
                className="w-10 h-10 flex items-center justify-center bg-gold/10 rounded-xl"
                whileHover={{ rotate: -10 }}
              >
                <svg className="w-5 h-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </motion.div>
              <div>
                <div className="text-sm font-bold text-white">Email</div>
                <div className="text-xs text-zinc-500">Yazid32875123@gmail.com</div>
              </div>
            </motion.div>

            <motion.div className="glass-card p-6" variants={fadeUp}>
              <h3 className="text-sm font-bold text-white mb-2">Disponibilidad</h3>
              <p className="text-xs text-zinc-400">
                Actualmente disponible para proyectos freelance. Respondo al instante por WhatsApp.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
