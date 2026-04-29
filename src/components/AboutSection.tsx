"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function AboutSection() {
  const benefits = [
    "Mais de 9 anos de atuação no mercado",
    "Equipe altamente treinada e especializada",
    "Agilidade e segurança nas entregas",
    "Ampla cobertura em São Paulo e Grande SP",
  ];

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-square md:aspect-video lg:aspect-square">
              <img
                src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=1000"
                alt="Motoboy realizando entrega"
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/60 to-transparent" />
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-8 -right-8 bg-red-600 text-white p-8 rounded-2xl shadow-xl hidden md:block border-4 border-white">
              <span className="block text-4xl font-black mb-1">9+</span>
              <span className="block font-medium leading-tight">Anos de<br/>Experiência</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2"
          >
            <h2 className="text-red-600 font-bold tracking-wider uppercase text-sm mb-3">
              Quem Somos
            </h2>
            <h3 className="text-4xl md:text-5xl font-black text-zinc-900 mb-6 leading-tight">
              Especialistas em logística e entregas rápidas
            </h3>
            
            <p className="text-lg text-zinc-600 mb-6 leading-relaxed">
              A <strong className="text-zinc-900">Coopstar Express</strong> é uma empresa especializada no serviço de entregas e coletas e já vem atuando há mais de nove anos no mercado.
            </p>
            <p className="text-lg text-zinc-600 mb-8 leading-relaxed">
              Oferecemos ótimos serviços e desempenhamos uma função importante para nossos clientes: agilizar os mais diversos serviços, tornando-nos uma empresa de destaque neste segmento em São Paulo (Capital) e Grande SP.
            </p>

            <ul className="space-y-4 mb-10">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="text-red-600 flex-shrink-0" size={24} />
                  <span className="text-zinc-800 font-medium">{benefit}</span>
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="inline-flex items-center justify-center bg-zinc-900 text-white px-8 py-4 rounded-full font-bold hover:bg-zinc-800 transition-colors shadow-lg"
            >
              Fale com um Consultor
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
