"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Brain, Database, Code2, Cpu } from "lucide-react";

const stats = [
  { value: "3+", label: "Ans d'expérience" },
  { value: "4", label: "Expériences professionnelles" },
  { value: "15+", label: "Technologies maîtrisées" },
  { value: "1", label: "Brevet industriel" },
];

const highlights = [
  {
    icon: Brain,
    title: "IA Agentique & LLMs",
    desc: "Architectures multi-agents, RAG, LangChain, Mistral, Claude, Perplexity",
  },
  {
    icon: Database,
    title: "Data Engineering",
    desc: "Airflow, pipelines ETL/ELT, Exasol, PostgreSQL, n8n",
  },
  {
    icon: Cpu,
    title: "MLOps & DevOps",
    desc: "MLflow, Docker, GitHub Actions, CI/CD, déploiement multi-VM",
  },
  {
    icon: Code2,
    title: "Computer Vision & NLP",
    desc: "YOLOv9, Donut, LayoutLM3, Rasa, sentiment analysis, OCR",
  },
];

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section header */}
          <div className="flex items-center gap-4 mb-16">
            <span className="text-violet-400 font-mono text-sm">01.</span>
            <h2 className="text-3xl font-bold text-white">À propos</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-violet-500/30 to-transparent" />
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left: text */}
            <div className="space-y-6">
              <p className="text-slate-300 text-lg leading-relaxed">
                Je suis <span className="text-violet-400 font-semibold">Eya Guirat</span>,
                ingénieure en informatique spécialisée en Data Science et IA, titulaire d&apos;un
                double diplôme et d&apos;un MSc en Data Management à{" "}
                <strong className="text-slate-200">Aivancity Paris</strong>. Actuellement{" "}
                <strong className="text-slate-200">AI Engineer chez Offisanté</strong>, je conçois
                des plateformes d&apos;analytics conversationnelles basées sur des architectures
                multi-agents IA.
              </p>
              <p className="text-slate-400 leading-relaxed">
                Mon parcours couvre un spectre large de l&apos;IA appliquée : de la conception
                de systèmes <strong className="text-slate-300">RAG & LLMs</strong> au
                déploiement de modèles en production, en passant par la{" "}
                <strong className="text-slate-300">Computer Vision</strong> — avec un brevet
                industriel obtenu chez{" "}
                <strong className="text-slate-300">STMicroelectronics</strong> — et l&apos;analyse
                sémantique NLP chez Civiliz.
              </p>
              <p className="text-slate-400 leading-relaxed">
                Je suis passionnée par l&apos;IA à fort impact métier : transformer des données
                brutes en décisions concrètes, via des agents intelligents, des pipelines robustes
                et des interfaces conversationnelles. Mon approche allie rigueur technique et
                sens du produit.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="p-4 bg-white/3 border border-white/5 rounded-xl"
                  >
                    <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                    <div className="text-sm text-slate-500 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: highlights */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 * i }}
                  className="card-hover p-5 bg-[#111118] rounded-xl"
                >
                  <div className="w-10 h-10 bg-violet-500/15 rounded-lg flex items-center justify-center mb-4">
                    <item.icon size={20} className="text-violet-400" />
                  </div>
                  <h3 className="font-semibold text-white mb-1">{item.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
