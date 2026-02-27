"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Briefcase, Calendar, MapPin } from "lucide-react";

/* ─── Helper : mise en gras des termes techniques ─── */
const techTerms = [
  "BIMI Analytics", "Router Agent", "Analyst Agent", "LLM Agent",
  "Claude Haiku", "GitHub Actions", "step-tree reasoning",
  "Amazon Bedrock", "Power BI", "ClicData", "PyTorch", "Prompt Engineering",
  "Web scraping", "sentiment analysis", "ETL",
  "Donut", "LayoutLM3", "YOLOv9", "Optuna", "VisionEncoderDecoderModel", "Document AI", "Computer Vision",
  "Rasa", "Rasa NLU", "NER", "Intent classification",
  "FastAPI", "Pydantic", "Python", "Exasol", "PostgreSQL", "n8n",
  "Docker", "React", "TypeScript", "Linux", "GHCR", "CI/CD",
  "Perplexity", "Mistral", "GPT", "LLM", "NLP", "SQL", "APIs", "API",
  "Claude", "KPI", "PDM",
];

function boldTech(text: string) {
  const sorted = [...techTerms].sort((a, b) => b.length - a.length);
  const pattern = sorted.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
  const regex = new RegExp(`(${pattern})`, "g");
  return text.split(regex).map((part, i) =>
    techTerms.includes(part) ? (
      <strong key={i} className="text-violet-300/80 font-semibold">
        {part}
      </strong>
    ) : (
      part
    )
  );
}

/* ─── Première expérience : BIMI Analytics (Offisanté) ─── */
const bimiContexte = `Offisanté est une startup spécialisée dans l'exploitation de données massives issues du secteur pharmaceutique, traitant les flux de plus de 10 000 pharmacies en France ainsi que les données de laboratoires majeurs tels que Pierre Fabre, L'Oréal, SVR, Nuxe, La Rosée, Respire, etc.

Dans ce contexte où les outils de BI traditionnels comme Power BI montrent leurs limites face à la complexité de ces données et au besoin d'analyses plus dynamiques, le projet BIMI Analytics a été conçu pour proposer une nouvelle génération de plateforme d'analytics conversationnelle basée sur l'IA.

L'objectif est de permettre aux équipes métier (marketing, direction commerciale, category managers) de :`;

const bimiContexteObjectifs = [
  "Analyser le chiffre d'affaires",
  "Mesurer les parts de marché (sell-in / sell-out)",
  "Comprendre le positionnement concurrentiel des laboratoires",
  "Identifier les produits les plus performants",
  "Suivre les dynamiques de croissance par segment et univers produit",
];

const bimiContexteSuite = `La plateforme va au-delà de l'analytics classique en permettant :`;

const bimiContextePlus = [
  "La génération automatique d'analyses et de graphiques",
  "La création et modification de slides de présentation via prompts",
  "L'utilisation d'agents IA pour interroger les données et produire des insights business",
  "Le croisement des données internes avec des tendances web via des agents de recherche",
];

const bimiContexteConclusion = `BIMI permet ainsi de construire une analyse marché complète et exploitable en présentation stratégique à partir d'un simple prompt conversationnel, réduisant drastiquement le temps entre la donnée brute et la prise de décision.`;

const bimiRealisation = [
  "Conception et développement d'une plateforme d'analytics IA (BIMI Analytics) basée sur une architecture agentique conversationnelle",
  "Développement du backend en Python (FastAPI) avec structuration modulaire (routers, services, agents), validation avancée via Pydantic et gestion de payloads dynamiques",
  "Création d'APIs analytiques dynamiques avec génération SQL paramétrée et calcul de KPI marché (CA, volumes, PDM, évolutions N-1, segmentations produits/laboratoires)",
  "Modélisation et optimisation de requêtes SQL complexes sur Exasol pour le traitement de données massives (agrégations, time bucketing, alignement N-1)",
  "Conception d'une architecture multi-agents IA : Router Agent (classification et routage), Analyst Agent (analyse quantitative via APIs), LLM Agent (raisonnement et synthèse business) avec plusieurs agents : Claude Haiku, Perplexity, GPT, Mistral",
  "Intégration de techniques de step-tree reasoning pour structurer le raisonnement des agents IA, tracer les sources de réponse et assurer la transparence des décisions analytiques",
  "Développement d'un système de mémoire conversationnelle basé sur PostgreSQL (historique des messages, contextualisation dynamique)",
  "Mise en place et configuration d'une VM dédiée n8n (environnement Linux) avec gestion sécurisée des credentials, variables d'environnement et déploiement Docker",
  "Création et orchestration de workflows n8n intégrant des AI agents pour générer des rapports \"Petit Journal\" à partir des APIs FastAPI",
  "Containerisation complète (backend, PostgreSQL, n8n) et déploiement multi-VM avec pipeline CI/CD GitHub Actions (build, push GHCR, déploiement automatisé)",
  "Collaboration avec l'équipe frontend (React/TypeScript) pour permettre la génération dynamique de graphiques et de slides modifiables via prompts IA",
];

const bimiTech = [
  "Python", "FastAPI", "Exasol", "SQL", "PostgreSQL",
  "Mistral", "Claude", "LLM", "Multi-agents IA",
  "Docker", "Linux", "n8n", "Power BI",
];

/* ─── Deuxième expérience : Civiliz ─── */
const civilizContexte = `Civiliz est une startup spécialisée dans l'analyse sémantique de données textuelles à grande échelle via des techniques de NLP et machine learning.

La solution permet de collecter des données issues d'APIs publiques et privées (avis utilisateurs, retours clients, formulaires, réseaux, enquêtes), de les traiter automatiquement, puis de les visualiser via des dashboards analytiques.`;

const civilizClients = [
  "France Services",
  "Transdev",
  "DPD",
  "Musée de Versailles",
  "Musée de l'Abbaye",
];

const civilizContexteConclusion = `L'objectif est de transformer des données textuelles non structurées en indicateurs décisionnels exploitables (satisfaction, thématiques dominantes, tendances, signaux faibles).`;

const civilizRealisation = [
  "Automatisation de la génération de résumés analytiques de dashboards via intégration LLM (Claude – Amazon Bedrock)",
  "Développement d'un pipeline complet : capture des dashboards, extraction des métriques clés, envoi au modèle, récupération et affichage du résumé synthétique",
  "Conception et déploiement de dashboards clients sur Power BI et ClicData (KPI, indicateurs sémantiques, tendances)",
  "Mise en œuvre d'analyses sémantiques avancées (classification, détection de thèmes, sentiment analysis) avec NLP et modèles PyTorch",
  "Développement de scripts Python pour la collecte automatisée de données via FastAPI et web scraping",
  "Nettoyage, structuration et transformation de données textuelles massives avant ingestion dans les outils BI",
  "Rédaction, test et optimisation de prompts pour améliorer la pertinence et la cohérence des synthèses générées par LLM",
  "Mise en place et maintenance de pipelines de traitement de données (ETL léger en Python)",
];

const civilizTech = ["Python", "Claude", "Amazon Bedrock", "LLM", "NLP", "PyTorch", "Power BI", "ClicData", "APIs", "Web scraping", "ETL", "Prompt Engineering"];

/* ─── Troisième expérience : STMicroelectronics ─── */
const stmContexte = `STMicroelectronics est une entreprise franco-italienne spécialisée dans les semi-conducteurs et les composants électroniques, opérant à l'échelle internationale.

L'objectif du projet était de dépasser les méthodes traditionnelles d'extraction de données basées sur l'OCR pour analyser des images techniques de composants électroniques (pinouts issus de datasheets).

Le projet visait à développer une solution avancée de Computer Vision + Document Understanding, capable d'extraire automatiquement :`;

const stmContexteObjectifs = [
  "Les numéros de broches (pin numbers)",
  "Les noms de broches (pin names)",
  "La structure complète des composants",
];

const stmContexteConclusion = `La solution développée a permis d'atteindre des niveaux de précision élevés et a donné lieu à un brevet industriel.`;

const stmRealisation = [
  "Développement d'un système avancé d'extraction d'informations à partir d'images de pinouts en remplaçant les méthodes OCR traditionnelles par des architectures deep learning orientées Document AI",
  "Fine-tuning de modèles vision-transformer (Donut, LayoutLM3) avec PyTorch pour l'extraction structurée de données, atteignant des précisions de 98.26 %, 96.71 % et 95.29 % selon les configurations",
  "Génération d'un dataset synthétique d'images de pinouts via Python afin d'augmenter la robustesse du modèle et améliorer la généralisation",
  "Entraînement et optimisation de YOLOv9 pour la détection d'objets et la localisation précise des zones d'intérêt dans les schémas techniques",
  "Optimisation avancée des hyperparamètres avec Optuna (learning rate, batch size, scheduler, architecture tuning)",
  "Implémentation d'un pipeline complet d'entraînement et d'inférence (VisionEncoderDecoderModel, preprocessing personnalisé, tokenisation spécifique aux pinouts)",
  "Création d'interfaces graphiques pour le déploiement interne des modèles et la validation métier des résultats",
];

const stmTech = ["PyTorch", "Donut", "LayoutLM3", "YOLOv9", "Optuna", "Python", "Document AI", "Computer Vision", "MLflow", "Docker", "GitLab CI/CD"];

/* ─── Quatrième expérience : ESPRIT ─── */
const espritContexte = `Développement d'un chatbot intelligent destiné aux étudiants de l'université ESPRIT, afin de faciliter l'accès aux informations académiques (planning, inscriptions, procédures administratives, événements, etc.).

L'objectif était de centraliser les réponses aux questions fréquentes des étudiants et de réduire la charge du service administratif via une solution automatisée basée sur le NLP.`;

const espritRealisation = [
  "Conception et développement d'un chatbot intelligent basé sur Rasa pour automatiser les réponses aux questions étudiantes",
  "Collecte automatisée de données via web scraping Python pour alimenter la base de connaissances du chatbot",
  "Nettoyage, structuration et transformation des données textuelles avec Python",
  "Implémentation de pipelines NLP pour l'analyse des intentions (intent classification) et l'extraction d'entités (NER)",
  "Entraînement et optimisation du modèle Rasa NLU pour améliorer la précision de compréhension des requêtes",
  "Définition de flux conversationnels (stories, rules) pour gérer les dialogues multi-étapes",
  "Tests et amélioration continue des performances du chatbot via ajustement des intents et enrichissement des données d'entraînement",
];

const espritTech = ["Rasa", "Python", "NLP", "NER", "Web scraping", "Intent classification"];

/* ─── Autres expériences ─── */
const otherExperiences: never[] = [];

type Tab = "contexte" | "realisation" | "environnement";

/* ─── Composant carte BIMI (featured) ─── */
function BimiCard({ inView }: { inView: boolean }) {
  const [activeTab, setActiveTab] = useState<Tab>("contexte");

  const tabs: { id: Tab; label: string }[] = [
    { id: "contexte", label: "Contexte" },
    { id: "realisation", label: "Réalisation" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="relative md:pl-16"
    >
      {/* Timeline dot */}
      <div className="absolute left-4 top-6 w-5 h-5 bg-violet-500/30 border-2 border-violet-400 rounded-full hidden md:flex items-center justify-center shadow-[0_0_12px_rgba(139,92,246,0.5)]">
        <div className="w-2 h-2 bg-violet-300 rounded-full" />
      </div>

      <div className="bg-[#111118] rounded-2xl border border-violet-500/25 overflow-hidden shadow-[0_0_40px_rgba(139,92,246,0.08)]">
        {/* Header */}
        <div className="p-6 pb-4 border-b border-white/5">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <h3 className="text-xl font-bold text-white">AI Engineer / Data Engineer</h3>
                <span className="text-xs font-mono text-violet-400 bg-violet-500/10 border border-violet-500/20 px-2 py-0.5 rounded-full">
                  CDI
                </span>
                <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                  En cours
                </span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <Briefcase size={14} className="text-violet-400" />
                <span className="text-violet-400 font-semibold">Offisanté</span>
                <span className="text-slate-600">·</span>
                <span className="text-slate-500 text-sm font-medium">Projet BIMI Analytics</span>
              </div>
            </div>
            <div className="flex flex-col items-start md:items-end gap-1 shrink-0">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Calendar size={12} />
                Sept 2025 — Présent
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-600">
                <MapPin size={12} />
                Paris, France
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-white/5 bg-black/20">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-6 py-3 text-sm font-medium transition-colors duration-200 ${
                activeTab === tab.id
                  ? "text-violet-300"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-px bg-violet-500"
                />
              )}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="p-6">
          <AnimatePresence mode="wait">
            {activeTab === "contexte" && (
              <motion.div
                key="contexte"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <p className="text-sm text-slate-400 leading-relaxed">{bimiContexte}</p>
                <ul className="space-y-1.5 pl-1">
                  {bimiContexteObjectifs.map((obj, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                      <span className="text-violet-500 mt-1.5 shrink-0">▸</span>
                      <span>{boldTech(obj)}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-slate-400 leading-relaxed">{bimiContexteSuite}</p>
                <ul className="space-y-1.5 pl-1">
                  {bimiContextePlus.map((p, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                      <span className="text-violet-500 mt-1.5 shrink-0">▸</span>
                      <span>{boldTech(p)}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-violet-300/80 italic leading-relaxed border-l-2 border-violet-500/40 pl-3">
                  {bimiContexteConclusion}
                </p>
              </motion.div>
            )}

            {activeTab === "realisation" && (
              <motion.div
                key="realisation"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <ul className="space-y-3">
                  {bimiRealisation.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-400 leading-relaxed">
                      <span className="text-violet-500 mt-1.5 shrink-0">▸</span>
                      <span>{boldTech(item)}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Environnement — toujours visible en bas */}
        <div className="px-6 pb-6 border-t border-white/5 pt-5">
          <p className="text-xs text-slate-600 font-mono mb-3 uppercase tracking-widest">
            Environnement technique
          </p>
          <div className="flex flex-wrap gap-2">
            {bimiTech.map((t) => (
              <span
                key={t}
                className="text-xs font-mono text-violet-300/80 bg-violet-500/8 border border-violet-500/15 px-2.5 py-1 rounded-md"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Composant carte Civiliz ─── */
function CivilizCard({ inView }: { inView: boolean }) {
  const [activeTab, setActiveTab] = useState<Tab>("contexte");

  const tabs: { id: Tab; label: string }[] = [
    { id: "contexte", label: "Contexte" },
    { id: "realisation", label: "Réalisation" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="relative md:pl-16"
    >
      {/* Timeline dot */}
      <div className="absolute left-4 top-6 w-5 h-5 bg-violet-500/20 border-2 border-violet-500 rounded-full hidden md:flex items-center justify-center">
        <div className="w-2 h-2 bg-violet-400 rounded-full" />
      </div>

      <div className="bg-[#111118] rounded-2xl border border-violet-500/15 overflow-hidden">
        {/* Header */}
        <div className="p-6 pb-4 border-b border-white/5">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <h3 className="text-xl font-bold text-white">Data Scientist / Data Analyst</h3>
                <span className="text-xs font-mono text-violet-400 bg-violet-500/10 border border-violet-500/20 px-2 py-0.5 rounded-full">
                  CDD
                </span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <Briefcase size={14} className="text-violet-400" />
                <span className="text-violet-400 font-semibold">Civiliz</span>
              </div>
            </div>
            <div className="flex flex-col items-start md:items-end gap-1 shrink-0">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Calendar size={12} />
                Oct 2024 — Sept 2025
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-600">
                <MapPin size={12} />
                Paris, France
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-white/5 bg-black/20">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-6 py-3 text-sm font-medium transition-colors duration-200 ${
                activeTab === tab.id
                  ? "text-violet-300"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="tab-indicator-civiliz"
                  className="absolute bottom-0 left-0 right-0 h-px bg-violet-500"
                />
              )}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="p-6">
          <AnimatePresence mode="wait">
            {activeTab === "contexte" && (
              <motion.div
                key="contexte"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <p className="text-sm text-slate-400 leading-relaxed">{civilizContexte}</p>
                <div>
                  <p className="text-sm text-slate-400 mb-2">Les clients incluent notamment :</p>
                  <ul className="space-y-1.5 pl-1">
                    {civilizClients.map((client, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-slate-300">
                        <span className="text-violet-500 shrink-0">▸</span>
                        {client}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="text-sm text-violet-300/80 italic leading-relaxed border-l-2 border-violet-500/40 pl-3">
                  {civilizContexteConclusion}
                </p>
              </motion.div>
            )}

            {activeTab === "realisation" && (
              <motion.div
                key="realisation"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <ul className="space-y-3">
                  {civilizRealisation.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-400 leading-relaxed">
                      <span className="text-violet-500 mt-1.5 shrink-0">▸</span>
                      <span>{boldTech(item)}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Environnement — toujours visible en bas */}
        <div className="px-6 pb-6 border-t border-white/5 pt-5">
          <p className="text-xs text-slate-600 font-mono mb-3 uppercase tracking-widest">
            Environnement technique
          </p>
          <div className="flex flex-wrap gap-2">
            {civilizTech.map((t) => (
              <span
                key={t}
                className="text-xs font-mono text-violet-300/80 bg-violet-500/8 border border-violet-500/15 px-2.5 py-1 rounded-md"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Composant carte STMicroelectronics ─── */
function STMicroCard({ inView }: { inView: boolean }) {
  const [activeTab, setActiveTab] = useState<Tab>("contexte");

  const tabs: { id: Tab; label: string }[] = [
    { id: "contexte", label: "Contexte" },
    { id: "realisation", label: "Réalisation" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="relative md:pl-16"
    >
      <div className="absolute left-4 top-6 w-5 h-5 bg-violet-500/20 border-2 border-violet-500 rounded-full hidden md:flex items-center justify-center">
        <div className="w-2 h-2 bg-violet-400 rounded-full" />
      </div>

      <div className="bg-[#111118] rounded-2xl border border-violet-500/15 overflow-hidden">
        {/* Header */}
        <div className="p-6 pb-4 border-b border-white/5">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <h3 className="text-xl font-bold text-white">Data Scientist — Computer Vision & IA</h3>
                <span className="text-xs font-mono text-violet-400 bg-violet-500/10 border border-violet-500/20 px-2 py-0.5 rounded-full">
                  Stage
                </span>
                <span className="text-xs font-mono text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full">
                  🏅 Brevet industriel
                </span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <Briefcase size={14} className="text-violet-400" />
                <span className="text-violet-400 font-semibold">STMicroelectronics</span>
              </div>
            </div>
            <div className="flex flex-col items-start md:items-end gap-1 shrink-0">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Calendar size={12} />
                Mars 2024 — Sept 2024
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-600">
                <MapPin size={12} />
                Paris, France
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-white/5 bg-black/20">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-6 py-3 text-sm font-medium transition-colors duration-200 ${
                activeTab === tab.id ? "text-violet-300" : "text-slate-500 hover:text-slate-300"
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="tab-indicator-stm"
                  className="absolute bottom-0 left-0 right-0 h-px bg-violet-500"
                />
              )}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="p-6">
          <AnimatePresence mode="wait">
            {activeTab === "contexte" && (
              <motion.div
                key="contexte"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <p className="text-sm text-slate-400 leading-relaxed">{stmContexte}</p>
                <ul className="space-y-1.5 pl-1">
                  {stmContexteObjectifs.map((obj, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-slate-300">
                      <span className="text-violet-500 shrink-0">▸</span>
                      {obj}
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-violet-300/80 italic leading-relaxed border-l-2 border-violet-500/40 pl-3">
                  {stmContexteConclusion}
                </p>
              </motion.div>
            )}

            {activeTab === "realisation" && (
              <motion.div
                key="realisation"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <ul className="space-y-3">
                  {stmRealisation.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-400 leading-relaxed">
                      <span className="text-violet-500 mt-1.5 shrink-0">▸</span>
                      <span>{boldTech(item)}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Environnement */}
        <div className="px-6 pb-6 border-t border-white/5 pt-5">
          <p className="text-xs text-slate-600 font-mono mb-3 uppercase tracking-widest">
            Environnement technique
          </p>
          <div className="flex flex-wrap gap-2">
            {stmTech.map((t) => (
              <span key={t} className="text-xs font-mono text-violet-300/80 bg-violet-500/8 border border-violet-500/15 px-2.5 py-1 rounded-md">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Composant carte ESPRIT ─── */
function ESPRITCard({ inView }: { inView: boolean }) {
  const [activeTab, setActiveTab] = useState<Tab>("contexte");

  const tabs: { id: Tab; label: string }[] = [
    { id: "contexte", label: "Contexte" },
    { id: "realisation", label: "Réalisation" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="relative md:pl-16"
    >
      <div className="absolute left-4 top-6 w-5 h-5 bg-violet-500/20 border-2 border-violet-500 rounded-full hidden md:flex items-center justify-center">
        <div className="w-2 h-2 bg-violet-400 rounded-full" />
      </div>

      <div className="bg-[#111118] rounded-2xl border border-violet-500/15 overflow-hidden">
        {/* Header */}
        <div className="p-6 pb-4 border-b border-white/5">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <h3 className="text-xl font-bold text-white">Développement Chatbot & NLP</h3>
                <span className="text-xs font-mono text-violet-400 bg-violet-500/10 border border-violet-500/20 px-2 py-0.5 rounded-full">
                  Stage
                </span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <Briefcase size={14} className="text-violet-400" />
                <span className="text-violet-400 font-semibold">ESPRIT</span>
              </div>
            </div>
            <div className="flex flex-col items-start md:items-end gap-1 shrink-0">
              <div className="flex items-center gap-1.5 text-xs text-slate-500">
                <Calendar size={12} />
                Juil 2023 — Sept 2023
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-600">
                <MapPin size={12} />
                Tunis, Tunisie
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-white/5 bg-black/20">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-6 py-3 text-sm font-medium transition-colors duration-200 ${
                activeTab === tab.id ? "text-violet-300" : "text-slate-500 hover:text-slate-300"
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="tab-indicator-esprit"
                  className="absolute bottom-0 left-0 right-0 h-px bg-violet-500"
                />
              )}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="p-6">
          <AnimatePresence mode="wait">
            {activeTab === "contexte" && (
              <motion.div
                key="contexte"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <p className="text-sm text-slate-400 leading-relaxed">{espritContexte}</p>
              </motion.div>
            )}

            {activeTab === "realisation" && (
              <motion.div
                key="realisation"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <ul className="space-y-3">
                  {espritRealisation.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-400 leading-relaxed">
                      <span className="text-violet-500 mt-1.5 shrink-0">▸</span>
                      <span>{boldTech(item)}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Environnement */}
        <div className="px-6 pb-6 border-t border-white/5 pt-5">
          <p className="text-xs text-slate-600 font-mono mb-3 uppercase tracking-widest">
            Environnement technique
          </p>
          <div className="flex flex-wrap gap-2">
            {espritTech.map((t) => (
              <span key={t} className="text-xs font-mono text-violet-300/80 bg-violet-500/8 border border-violet-500/15 px-2.5 py-1 rounded-md">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Composant principal ─── */
export default function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="experience" className="py-24 relative bg-[#0d0d14]">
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
            <span className="text-violet-400 font-mono text-sm">02.</span>
            <h2 className="text-3xl font-bold text-white">Expérience</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-violet-500/30 to-transparent" />
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/50 via-violet-500/20 to-transparent hidden md:block" />

            <div className="space-y-8">
              {/* Featured : BIMI Analytics */}
              <BimiCard inView={inView} />

              {/* Civiliz */}
              <CivilizCard inView={inView} />

              {/* STMicroelectronics */}
              <STMicroCard inView={inView} />

              {/* ESPRIT */}
              <ESPRITCard inView={inView} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
