import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import React from 'react';

export default function Contact() {

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-[var(--font-display)] tracking-wide uppercase mb-6"
          >
            Fale <span className="text-primary-light">Connosco</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-400"
          >
            Pronto para dar uma nova vida ao seu carro? Preencha o formulário ou utilize os nossos contactos diretos.
          </motion.p>
        </div>

        <div className="max-w-4xl mx-auto">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-surface p-8 md:p-12 border border-white/10"
          >
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10 gap-6">
              <h2 className="text-3xl font-heading font-bold tracking-wider uppercase">Informações de Contacto</h2>
              <a 
                href="https://wa.me/351900000000?text=Ol%C3%A1%20Renew%20Garage,%20gostaria%20de%20pedir%20um%20or%C3%A7amento."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#1ebd5b] text-white font-heading font-bold tracking-widest uppercase py-4 px-8 inline-flex items-center justify-center gap-3 transition-colors shadow-lg shadow-[#25D366]/20"
              >
                Whatsapp <Send size={20} />
              </a>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                  <MapPin className="text-primary-light" size={24} />
                </div>
                <div>
                  <h3 className="font-heading font-bold uppercase tracking-wider text-lg mb-1">Localização</h3>
                  <p className="text-gray-400 leading-relaxed">Rua da Garagem, Lote 12<br/>Tavira, Algarve 8800-000<br/>Portugal</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                  <Phone className="text-primary-light" size={24} />
                </div>
                <div>
                  <h3 className="font-heading font-bold uppercase tracking-wider text-lg mb-1">Telefone / Reservas</h3>
                  <p className="text-gray-400 leading-relaxed">+351 900 000 000</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                  <Mail className="text-primary-light" size={24} />
                </div>
                <div>
                  <h3 className="font-heading font-bold uppercase tracking-wider text-lg mb-1">Email</h3>
                  <p className="text-gray-400 leading-relaxed">info@renewgarage.pt</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                  <Clock className="text-primary-light" size={24} />
                </div>
                <div>
                  <h3 className="font-heading font-bold uppercase tracking-wider text-lg mb-1">Horário</h3>
                  <p className="text-gray-400 leading-relaxed">Seg - Sex: 09:00 - 18:00<br/>Sábados: Apenas por marcação</p>
                </div>
              </div>
            </div>

            {/* Embed Map Placeholder */}
            <div className="mt-12 overflow-hidden aspect-[16/9] bg-background relative border border-white/10">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12708.23234909893!2d-7.653424108845037!3d37.126569106069004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd1abb0d908fffff%3A0xe7a5c5dd9a2a95c!2sTavira!5e0!3m2!1spt-PT!2spt!4v1715699500000!5m2!1spt-PT!2spt" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) grayscale(80%) contrast(120%)" }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização Renew Garage Tavira"
              ></iframe>
            </div>

          </motion.div>

        </div>
      </div>
    </div>
  );
}
