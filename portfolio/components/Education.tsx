"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { GraduationCap, Award, Calendar } from "lucide-react";

const education = [
  {
    degree: "MSc Data Management",
    school: "Aivancity",
    location: "Paris, France",
    period: "2024 — 2025",
    description: "Master spécialisé en gestion et exploitation des données massives, machine learning avancé et gouvernance des données.",
    highlight: true,
  },
  {
    degree: "Diplôme d'Ingénieur en Informatique",
    school: "ESPRIT",
    location: "Tunis, Tunisie",
    period: "2021 — 2024",
    description: "Formation d'ingénieur en génie logiciel, intelligence artificielle, systèmes distribués et développement full-stack.",
    highlight: true,
  },
  {
    degree: "Master 1 Actuariat",
    school: "Le Mans Université",
    location: "Le Mans, France",
    period: "2022 — 2023",
    description: "Formation en mathématiques appliquées, statistiques avancées, modélisation actuarielle et gestion des risques.",
    highlight: false,
  },
  {
    degree: "Cycle Préparatoire — Physique & Chimie",
    school: "IPEIN",
    location: "Nabeul, Tunisie",
    period: "2019 — 2021",
    description: "Formation scientifique intensive en mathématiques, physique et chimie pour intégrer les grandes écoles d'ingénieurs.",
    highlight: false,
  },
];

const certifications = [
  {
    title: "NLP with Classification and Vector Spaces",
    issuer: "Coursera — DeepLearning.AI",
    icon: "📜",
    color: "violet",
  },
  {
    title: "MLOps Engineering on AWS",
    issuer: "Amazon Web Services",
    icon: "☁️",
    color: "indigo",
  },
];

const languages = [
  { name: "Français", level: "C1 — Courant", pct: 92 },
  { name: "Anglais", level: "C1 — Courant", pct: 88 },
];

export default function Education() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="education" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section header */}
          <div className="flex items-center gap-4 mb-16">
            <span className="text-violet-400 font-mono text-sm">05.</span>
            <h2 className="text-3xl font-bold text-white">Formation</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-violet-500/30 to-transparent" />
          </div>

          <div className="grid lg:grid-cols-3 gap-10">
            {/* Education list */}
            <div className="lg:col-span-2 space-y-5">
              {education.map((edu, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`card-hover bg-[#111118] rounded-2xl p-5 flex gap-4 ${
                    edu.highlight ? "border-l-2 border-violet-500" : ""
                  }`}
                >
                  <div className="w-10 h-10 bg-violet-500/15 rounded-xl flex items-center justify-center shrink-0 mt-1">
                    <GraduationCap size={20} className="text-violet-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-1">
                      <h3 className="font-bold text-white text-sm">{edu.degree}</h3>
                      <div className="flex items-center gap-1 text-xs text-slate-500 shrink-0">
                        <Calendar size={11} />
                        {edu.period}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-violet-400 text-sm font-medium">{edu.school}</span>
                      <span className="text-slate-700">·</span>
                      <span className="text-xs text-slate-500">{edu.location}</span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">{edu.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Right column: certs + languages */}
            <div className="space-y-8">
              {/* Certifications */}
              <div>
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Award size={14} className="text-violet-400" />
                  Certifications
                </h3>
                <div className="space-y-3">
                  {certifications.map((cert, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                      className="card-hover bg-[#111118] rounded-xl p-4"
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-xl">{cert.icon}</span>
                        <div>
                          <p className="text-sm font-medium text-white leading-snug">{cert.title}</p>
                          <p className="text-xs text-slate-500 mt-1">{cert.issuer}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Languages */}
              <div>
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-4">
                  Langues
                </h3>
                <div className="space-y-4">
                  {languages.map((lang, i) => (
                    <motion.div
                      key={lang.name}
                      initial={{ opacity: 0, y: 10 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.6 + i * 0.1 }}
                    >
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-sm text-slate-300 font-medium">{lang.name}</span>
                        <span className="text-xs text-slate-500">{lang.level}</span>
                      </div>
                      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${lang.pct}%` } : {}}
                          transition={{ duration: 0.8, delay: 0.8 + i * 0.1 }}
                          className="h-full bg-gradient-to-r from-violet-600 to-indigo-500 rounded-full"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
