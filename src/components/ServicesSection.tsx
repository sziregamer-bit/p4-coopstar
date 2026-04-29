"use client";

import { motion } from "framer-motion";
import { FileText, Truck, Map, Package } from "lucide-react";

export default function ServicesSection() {
  const services = [
    {
      icon: <FileText size={32} />,
      title: "Serviços Moto Frete",
      description: "Entregas rápidas de documentos e pequenos volumes de um ponto a outro da cidade, incluindo serviços bancários, cartórios, despachos e retiradas em aeroportos.",
      image: "/images/service_moto_frete.png",
    },
    {
      icon: <Package size={32} />,
      title: "Delivery Corporativo",
      description: "Se sua empresa tem um grande volume de encomendas, implantamos um serviço de delivery com o melhor custo-benefício. Ideal para Farmácias, Pizzarias, Auto Peças, etc.",
      image: "/images/service_delivery_corp.png",
    },
    {
      icon: <Map size={32} />,
      title: "Fora da Capital",
      description: "Realizamos serviços também fora da capital paulista com total segurança e garantia de prazos. Consulte nossa tabela de preços para mais informações.",
      image: "/images/service_fora_capital.png",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="services" className="py-24 bg-zinc-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-red-600 font-bold tracking-wider uppercase text-sm mb-3">
            Nossos Serviços
          </h2>
          <h3 className="text-4xl md:text-5xl font-black text-zinc-900 mb-6">
            Soluções completas para a sua necessidade
          </h3>
          <p className="text-lg text-zinc-600">
            Oferecemos uma variedade de opções logísticas para atender sua empresa com eficiência, segurança e o melhor custo-benefício.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 group cursor-pointer border border-zinc-100"
            >
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-zinc-900/20 group-hover:bg-transparent transition-colors z-10" />
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white p-3 rounded-xl shadow-md z-20 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
                  {service.icon}
                </div>
              </div>
              <div className="p-8">
                <h4 className="text-2xl font-bold text-zinc-900 mb-4">{service.title}</h4>
                <p className="text-zinc-600 leading-relaxed">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to action for pricing */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-zinc-900 p-1 rounded-full p-2">
            <div className="flex flex-col sm:flex-row items-center gap-4 bg-zinc-800 rounded-full py-2 px-4 sm:pr-2">
              <span className="text-zinc-300 font-medium px-4">Quer saber os valores?</span>
              <a
                href="#contact"
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-full font-bold transition-colors w-full sm:w-auto"
              >
                Solicite nossa tabela de preços
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
