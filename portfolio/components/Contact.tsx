"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Mail, MapPin, Phone, Linkedin, Send } from "lucide-react";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "guirateya02@gmail.com",
    href: "mailto:guirateya02@gmail.com",
  },
  {
    icon: Phone,
    label: "Téléphone",
    value: "+33 6 05 87 72 52",
    href: "tel:+33605877252",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/guirat-eya",
    href: "https://linkedin.com/in/guirat-eya",
  },
  {
    icon: MapPin,
    label: "Localisation",
    value: "Paris, France",
    href: null,
  },
];

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="contact" className="py-24 relative bg-[#0d0d14]">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-violet-600/8 rounded-full blur-[80px] pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section header */}
          <div className="flex items-center gap-4 mb-16">
            <span className="text-violet-400 font-mono text-sm">06.</span>
            <h2 className="text-3xl font-bold text-white">Contact</h2>
            <div className="flex-1 h-px bg-gradient-to-r from-violet-500/30 to-transparent" />
          </div>

          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Construisons quelque chose{" "}
              <span className="gradient-text">ensemble</span>
            </h3>
            <p className="text-slate-400 text-lg max-w-xl mx-auto leading-relaxed">
              Que ce soit pour un projet IA, une opportunité professionnelle ou juste
              pour échanger — n&apos;hésitez pas à me contacter !
            </p>
          </div>

          {/* Contact cards */}
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            {contactLinks.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="card-hover flex items-center gap-4 p-5 bg-[#111118] rounded-2xl group"
                  >
                    <div className="w-11 h-11 bg-violet-500/15 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-violet-500/25 transition-colors">
                      <item.icon size={20} className="text-violet-400" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-0.5">{item.label}</p>
                      <p className="text-sm font-medium text-slate-300 group-hover:text-violet-300 transition-colors">
                        {item.value}
                      </p>
                    </div>
                  </a>
                ) : (
                  <div className="flex items-center gap-4 p-5 bg-[#111118] rounded-2xl border border-white/5">
                    <div className="w-11 h-11 bg-violet-500/15 rounded-xl flex items-center justify-center shrink-0">
                      <item.icon size={20} className="text-violet-400" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-0.5">{item.label}</p>
                      <p className="text-sm font-medium text-slate-300">{item.value}</p>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-center"
          >
            <motion.a
              href="mailto:guirateya02@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-violet-600 hover:bg-violet-500 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 text-lg"
            >
              <Send size={20} />
              Envoyer un message
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
