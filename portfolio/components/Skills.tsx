"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const skillCategories = [
  {
    title: "IA / ML / DL",
    icon: "🧠",
    skills: [
      { name: "Scikit-Learn", level: 95 },
      { name: "TensorFlow / Keras", level: 90 },
      { name: "PyTorch", level: 88 },
      { name: "XGBoost / LightGBM", level: 90 },
      { name: "Transformers (HuggingFace)", level: 85 },
    ],
  },
  {
    title: "NLP / LLMs",
    icon: "💬",
    skills: [
      { name: "LangChain", level: 90 },
      { name: "RAG", level: 88 },
      { name: "BERT / GPT", level: 85 },
      { name: "Amazon Bedrock", level: 82 },
      { name: "Prompt Engineering", level: 85 },
    ],
  },
  {
    title: "Data Engineering",
    icon: "🗄️",
    skills: [
      { name: "Apache Airflow", level: 85 },
      { name: "Apache Spark", level: 75 },
      { name: "ETL / Pipelines", level: 82 },
      { name: "n8n", level: 80 },
    ],
  },
  {
    title: "MLOps & DevOps",
    icon: "⚙️",
    skills: [
      { name: "MLflow", level: 88 },
      { name: "Docker", level: 90 },
      { name: "GitLab CI/CD", level: 82 },
      { name: "GitHub Actions", level: 80 },
      { name: "AWS", level: 75 },
    ],
  },
  {
    title: "Bases de données",
    icon: "💾",
    skills: [
      { name: "PostgreSQL", level: 90 },
      { name: "MongoDB", level: 85 },
      { name: "MySQL", level: 88 },
      { name: "Exasol", level: 78 },
      { name: "Redis", level: 72 },
    ],
  },
  {
    title: "Langages & Web",
    icon: "💻",
    skills: [
      { name: "Python", level: 97 },
      { name: "R", level: 80 },
      { name: "JavaScript / React", level: 78 },
      { name: "FastAPI", level: 88 },
      { name: "Java", level: 72 },
    ],
  },
];

const techBadges = [
  "Python", "PyTorch", "TensorFlow", "LangChain", "FastAPI",
  "Airflow", "n8n", "Exasol", "MLflow", "Docker",
  "GitHub Actions", "GitLab CI/CD", "React", "PostgreSQL", "MongoDB", "AWS",
  "BERT", "GPT", "RAG", "Spark", "Amazon Bedrock",
  "Power BI", "Plotly", "Rasa", "Git", "Optuna",
];

export default function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section header */}
          <div className="flex items-center gap-4 mb-16">
            <span className="text-violet-400 font-mono text-sm">03.</span>
            <h2 className="text-3xl font-bold text-white">Compétences</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-violet-500/30 to-transparent" />
          </div>

          {/* Skill categories */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {skillCategories.map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="card-hover bg-[#111118] rounded-2xl p-6"
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-2xl">{cat.icon}</span>
                  <h3 className="font-bold text-white">{cat.title}</h3>
                </div>
                <div className="space-y-3.5">
                  {cat.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-sm text-slate-400">{skill.name}</span>
                        <span className="text-xs font-mono text-violet-400">{skill.level}%</span>
                      </div>
                      <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${skill.level}%` } : {}}
                          transition={{ duration: 0.8, delay: 0.2 + i * 0.05 }}
                          className="h-full bg-gradient-to-r from-violet-600 to-indigo-500 rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Tech cloud */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="p-6 bg-[#111118] rounded-2xl border border-white/5"
          >
            <p className="text-xs text-slate-600 font-mono mb-4 uppercase tracking-widest">Stack complète</p>
            <div className="flex flex-wrap gap-2">
              {techBadges.map((tech, i) => (
                <motion.span
                  key={tech}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: 0.5 + i * 0.03 }}
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(139, 92, 246, 0.15)" }}
                  className="text-xs font-mono text-slate-400 bg-white/3 border border-white/8 hover:border-violet-500/30 hover:text-violet-300 px-3 py-1.5 rounded-lg cursor-default transition-all duration-150"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
