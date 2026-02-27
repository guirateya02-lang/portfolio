"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="py-8 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-slate-600 font-mono">
          Conçu & développé par{" "}
          <span className="text-violet-400">Eya Guirat</span>
        </p>
        <div className="flex items-center gap-6">
          <a
            href="mailto:guirateya02@gmail.com"
            className="text-xs text-slate-600 hover:text-violet-400 transition-colors"
          >
            guirateya02@gmail.com
          </a>
          <a
            href="https://linkedin.com/in/guirat-eya"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-slate-600 hover:text-violet-400 transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
