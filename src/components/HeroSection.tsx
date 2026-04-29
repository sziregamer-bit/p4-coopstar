"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Clock, MapPin } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-zinc-900">
      {/* Background Image / Pattern */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-900/90 to-transparent z-10" />
        <img
          src="/images/hero_delivery_bg.png"
          alt="Moto Frete"
          className="w-full h-full object-cover opacity-40 mix-blend-overlay"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-red-600/20 text-red-500 font-semibold text-sm mb-6 border border-red-500/30">
              Mais de 9 anos de excelência
            </span>
            <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6">
              Entregas Rápidas e <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-700">Seguras</span> para sua Empresa
            </h1>
            <p className="text-lg md:text-xl text-zinc-300 mb-10 max-w-2xl leading-relaxed">
              Soluções completas em logística expressa. Agilize seus serviços com a Coopstar Express e tenha a tranquilidade de entregas pontuais em toda São Paulo.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#services"
                className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:-translate-y-1 hover:shadow-[0_10px_40px_-10px_rgba(220,38,38,0.7)]"
              >
                Conheça Nossos Serviços
                <ArrowRight size={20} />
              </a>
              <a
                href="#contact"
                className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-full font-bold text-lg backdrop-blur-sm transition-all"
              >
                Solicitar Cotação
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-white/10 pt-8"
          >
            <div className="flex items-center gap-3">
              <div className="bg-red-600/20 p-3 rounded-xl">
                <Clock className="text-red-500" size={24} />
              </div>
              <div>
                <h4 className="text-white font-bold">Atendimento 24h</h4>
                <p className="text-zinc-400 text-sm">Com agendamento</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-red-600/20 p-3 rounded-xl">
                <ShieldCheck className="text-red-500" size={24} />
              </div>
              <div>
                <h4 className="text-white font-bold">Total Segurança</h4>
                <p className="text-zinc-400 text-sm">Carga protegida</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-red-600/20 p-3 rounded-xl">
                <MapPin className="text-red-500" size={24} />
              </div>
              <div>
                <h4 className="text-white font-bold">Cobertura Total</h4>
                <p className="text-zinc-400 text-sm">SP e Grande SP</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
