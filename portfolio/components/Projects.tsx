"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ExternalLink, Calendar } from "lucide-react";

const projects = [
  {
    title: "Visualisation des courbes de charge",
    client: "Enedis",
    period: "Nov 2023 — Jan 2024",
    description:
      "Conception d'un tableau de bord interactif pour la visualisation et l'analyse des courbes de charge électrique. Traitement de larges volumes de données temporelles et création de visualisations avancées pour l'aide à la décision.",
    tech: ["Python", "Matplotlib", "Seaborn", "Plotly", "Pandas", "Jupyter"],
    category: "Data Visualization",
    emoji: "⚡",
    highlight: false,
  },
  {
    title: "Visualisation des flux de mobilité",
    client: "Dijon Métropole",
    period: "Sept 2023 — Jan 2024",
    description:
      "Analyse et visualisation des flux de mobilité urbaine pour optimiser la gestion des transports. Traitement de données géospatiales complexes pour la cartographie des déplacements et identification de patterns de mobilité.",
    tech: ["Python", "GeoPandas", "Folium", "Plotly", "PostgreSQL"],
    category: "Géospatial",
    emoji: "🗺️",
    highlight: false,
  },
  {
    title: "Career Center Platform",
    client: "ESPRIT",
    period: "Jan 2023 — Mai 2023",
    description: "Développement d'une plateforme de gestion des offres d'emploi et de stages pour les étudiants, intégrant des composants Data Science avancés.",
    bullets: [
      "Extraction de données textuelles depuis images et PDF via OCR",
      "Web scraping d'offres et profils LinkedIn",
      "Analyse sémantique NLP",
      "Modèles de recommandation avec Keras et TensorFlow",
      "Visualisation Power BI et interface Django",
    ],
    tech: ["OCR", "NLP", "TensorFlow", "Keras", "Django", "Web scraping", "Power BI"],
    category: "Data Science",
    emoji: "💼",
    highlight: false,
  },
];

export default function Projects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="projects" className="py-24 relative bg-[#0d0d14]">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:60px_60px]" />
      <div className="relative max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section header */}
          <div className="flex items-center gap-4 mb-16">
            <span className="text-violet-400 font-mono text-sm">04.</span>
            <h2 className="text-3xl font-bold text-white">Projets</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-violet-500/30 to-transparent" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={`card-hover bg-[#111118] rounded-2xl p-6 flex flex-col ${
                  project.highlight ? "border border-violet-500/20" : ""
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{project.emoji}</span>
                    {project.highlight && (
                      <span className="text-xs font-mono text-violet-400 bg-violet-500/10 border border-violet-500/20 px-2 py-0.5 rounded-full">
                        Featured
                      </span>
                    )}
                  </div>
                  <span className="text-xs text-slate-600 bg-white/3 px-2 py-0.5 rounded-md border border-white/5">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white mb-1">{project.title}</h3>

                <div className="flex items-center gap-3 mb-3">
                  <span className="text-sm text-violet-400 font-medium">{project.client}</span>
                  <span className="text-slate-700">·</span>
                  <span className="flex items-center gap-1 text-xs text-slate-500">
                    <Calendar size={11} />
                    {project.period}
                  </span>
                </div>

                <p className="text-sm text-slate-400 leading-relaxed mb-3">
                  {project.description}
                </p>
                {"bullets" in project && project.bullets ? (
                  <ul className="space-y-1.5 mb-4 flex-1">
                    {(project.bullets as string[]).map((b, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-slate-400">
                        <span className="text-violet-500 mt-1.5 shrink-0">▸</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="flex-1" />
                )}

                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono text-violet-300/70 bg-violet-500/8 border border-violet-500/15 px-2 py-0.5 rounded-md"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
