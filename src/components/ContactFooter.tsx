"use client";

import { MapPin, Phone, Mail, Send } from "lucide-react";
import { useState } from "react";

export default function ContactFooter() {
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("sending");
    // Simulando envio de formulário
    setTimeout(() => {
      setFormStatus("success");
      setTimeout(() => setFormStatus("idle"), 3000);
    }, 1500);
  };

  return (
    <footer id="contact" className="bg-zinc-900 pt-24 pb-8 relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          
          {/* Informações de Contato */}
          <div>
            <h2 className="text-red-500 font-bold tracking-wider uppercase text-sm mb-3">
              Contato / Localização
            </h2>
            <h3 className="text-4xl md:text-5xl font-black text-white mb-8">
              Fale Conosco
            </h3>
            <p className="text-zinc-400 text-lg mb-12 max-w-md">
              Estamos prontos para atender a sua empresa. Entre em contato conosco para orçamentos, dúvidas ou sugestões.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-zinc-800 p-4 rounded-full text-red-500 flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-xl mb-1">Endereço</h4>
                  <p className="text-zinc-400">
                    Av. Jurucê, 898 - Moema<br />
                    São Paulo - SP
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-zinc-800 p-4 rounded-full text-red-500 flex-shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-xl mb-1">Telefones</h4>
                  <p className="text-zinc-400">
                    (11) 5052-3563<br />
                    (11) 5051-4442
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-zinc-800 p-4 rounded-full text-red-500 flex-shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-xl mb-1">E-mail</h4>
                  <p className="text-zinc-400">coopstar_express@hotmail.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Formulário */}
          <div className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl relative">
            <h4 className="text-2xl font-bold text-zinc-900 mb-6">Envie uma mensagem</h4>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-zinc-700 mb-1">Nome completo</label>
                <input
                  type="text"
                  id="name"
                  required
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-zinc-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                  placeholder="Seu nome"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-zinc-700 mb-1">E-mail</label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-zinc-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                    placeholder="seu@email.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-zinc-700 mb-1">Telefone</label>
                  <input
                    type="tel"
                    id="phone"
                    required
                    className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-zinc-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                    placeholder="(11) 90000-0000"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-zinc-700 mb-1">Mensagem</label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-3 text-zinc-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all resize-none"
                  placeholder="Como podemos ajudar?"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={formStatus !== "idle"}
                className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-white transition-all ${
                  formStatus === "success" ? "bg-green-600 hover:bg-green-700" : "bg-red-600 hover:bg-red-700 hover:-translate-y-0.5 shadow-lg"
                }`}
              >
                {formStatus === "idle" && (
                  <>
                    <Send size={20} />
                    Enviar Mensagem
                  </>
                )}
                {formStatus === "sending" && "Enviando..."}
                {formStatus === "success" && "Mensagem Enviada!"}
              </button>
            </form>
          </div>
        </div>

        {/* Rodapé Bottom */}
        <div className="border-t border-zinc-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-zinc-500 text-sm">
          <p>© {new Date().getFullYear()} Coopstar Express. Todos os direitos reservados.</p>
          <div className="flex items-center gap-2">
            <span>Desenvolvimento</span>
            <a href="#" className="font-bold text-zinc-400 hover:text-white transition-colors">Estúdio Criarte</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
