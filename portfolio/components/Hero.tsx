"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Linkedin } from "lucide-react";
import Image from "next/image";

const roles = ["AI Engineer", "Data Engineer", "Data Scientist", "MLOps"];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:50px_50px]" />

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-indigo-600/8 rounded-full blur-[80px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

          {/* Left : texte */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge disponibilité */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 mb-8 text-xs font-mono text-violet-300 bg-violet-500/10 border border-violet-500/20 rounded-full"
            >
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              Disponible pour de nouvelles opportunités
            </motion.div>

            {/* Nom */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl md:text-6xl font-bold mb-4 tracking-tight"
            >
              <span className="text-white">Eya </span>
              <span className="gradient-text">Guirat</span>
            </motion.h1>

            {/* Rôles */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-6"
            >
              {roles.map((role) => (
                <span
                  key={role}
                  className="px-3 py-1 text-sm font-medium text-violet-300 bg-violet-500/10 border border-violet-500/20 rounded-full"
                >
                  {role}
                </span>
              ))}
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="text-lg text-slate-400 max-w-xl mb-10 leading-relaxed mx-auto lg:mx-0"
            >
              Ingénieure spécialisée en IA & Data, passionnée par les architectures
              multi-agents, les LLMs et la création de solutions analytiques intelligentes.
              Basée à{" "}
              <span className="text-violet-400 font-medium">Paris, France</span>.
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10"
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-7 py-3.5 bg-violet-600 hover:bg-violet-500 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40"
              >
                <Mail size={18} />
                Me contacter
              </motion.a>
              <motion.a
                href="#experience"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-7 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-violet-500/40 text-slate-300 font-semibold rounded-xl transition-all duration-200"
              >
                Voir mon parcours
              </motion.a>
            </motion.div>

            {/* Liens sociaux */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex items-center justify-center lg:justify-start gap-5 flex-wrap"
            >
              <a
                href="https://linkedin.com/in/guirat-eya"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-500 hover:text-violet-400 transition-colors text-sm font-medium"
              >
                <Linkedin size={16} />
                LinkedIn
              </a>
              <span className="text-slate-700">·</span>
              <a
                href="mailto:guirateya02@gmail.com"
                className="flex items-center gap-2 text-slate-500 hover:text-violet-400 transition-colors text-sm font-medium"
              >
                <Mail size={16} />
                guirateya02@gmail.com
              </a>
              <span className="text-slate-700">·</span>
              <span className="flex items-center gap-2 text-slate-500 text-sm">
                <MapPin size={16} />
                Paris, France
              </span>
            </motion.div>
          </div>

          {/* Right : photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="shrink-0"
          >
            <div className="relative w-56 h-56 md:w-64 md:h-64 lg:w-72 lg:h-72">
              {/* Glow derrière la photo */}
              <div className="absolute inset-0 rounded-full bg-violet-500/20 blur-2xl scale-110" />
              {/* Anneau animé */}
              <div className="absolute inset-0 rounded-full border-2 border-violet-500/30 animate-[spin_8s_linear_infinite]" />
              <div className="absolute inset-2 rounded-full border border-violet-400/20" />
              {/* Photo */}
              <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-violet-500/40">
                <Image
                  src="/eya.png"
                  alt="Eya Guirat"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-slate-600 font-mono">scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-8 bg-gradient-to-b from-violet-500/50 to-transparent"
        />
      </motion.div>
    </section>
  );
}
