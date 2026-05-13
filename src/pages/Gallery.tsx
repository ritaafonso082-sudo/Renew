import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { Info, X, Instagram } from 'lucide-react';

const portfolioItems = [
  {
    id: 1,
    category: "ceramic",
    title: "Porsche 911 GT3",
    description: "Correção de pintura 2 steps e aplicação de cerâmica 5 anos.",
    before: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1500&auto=format&fit=crop",
    after: "https://images.unsplash.com/photo-1503370214828-560e2ab46f90?q=80&w=1500&auto=format&fit=crop"
  },
  {
    id: 2,
    category: "interior",
    title: "Range Rover Velar",
    description: "Detailing interior profundo e condicionamento de peles claras.",
    before: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=1500&auto=format&fit=crop",
    after: "https://plus.unsplash.com/premium_photo-1664301382413-5bce2c7ea1b8?q=80&w=1500&auto=format&fit=crop"
  },
  {
    id: 3,
    category: "paint",
    title: "Audi RS6 Avant",
    description: "Recuperação de pintura oxidada para preto piano imaculado.",
    before: "https://images.unsplash.com/photo-1605515298946-d062f2e9da53?q=80&w=1500&auto=format&fit=crop",
    after: "https://images.unsplash.com/photo-1614022416075-8bd86dcee93f?q=80&w=1500&auto=format&fit=crop"
  },
  {
    id: 4,
    category: "exterior",
    title: "BMW M4 Competition",
    description: "Lavagem de detalhe e aplicação de selante sintético.",
    before: "https://images.unsplash.com/photo-1555353540-64fd3738fb92?q=80&w=1500&auto=format&fit=crop",
    after: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=1500&auto=format&fit=crop"
  },
  {
    id: 5,
    category: "paint",
    title: "Mercedes A-Class AMG",
    description: "Remoção de marcas de água profundas e polimento geral.",
    before: "https://images.unsplash.com/photo-1552930294-6b595f4c2974?q=80&w=1500&auto=format&fit=crop",
    after: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=1500&auto=format&fit=crop"
  },
  {
    id: 6,
    category: "ceramic",
    title: "Tesla Model 3",
    description: "Preparação de proteção de pintura para viatura nova com Coating.",
    before: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?q=80&w=1500&auto=format&fit=crop",
    after: "https://images.unsplash.com/photo-1536700503339-1e4b06520771?q=80&w=1500&auto=format&fit=crop"
  }
];

export default function Gallery() {
  const [filter, setFilter] = useState("all");
  const [selectedImage, setSelectedImage] = useState<null | typeof portfolioItems[0]>(null);

  const filteredItems = filter === "all" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === filter);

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
            Trabalhos <span className="text-primary-light">Realizados</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-400"
          >
            Explore as nossas transformações "Antes e Depois". O detalhe está na diferença.
          </motion.p>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {[
            { id: "all", label: "Tudo" },
            { id: "exterior", label: "Exterior" },
            { id: "interior", label: "Interior" },
            { id: "paint", label: "Polimento" },
            { id: "ceramic", label: "Cerâmica" }
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-5 py-2 rounded-none uppercase tracking-widest font-heading font-bold text-sm transition-colors ${
                filter === f.id 
                ? 'bg-primary text-white' 
                : 'bg-surface border border-white/10 text-gray-400 hover:text-white hover:border-white/30'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredItems.map(item => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="group relative overflow-hidden aspect-square cursor-pointer bg-surface border border-white/10"
                onClick={() => setSelectedImage(item)}
              >
                <img 
                  src={item.after} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <h3 className="text-2xl font-heading font-bold uppercase tracking-wider text-white mb-1">{item.title}</h3>
                  <div className="flex items-center gap-2 text-primary-light text-sm font-heading tracking-widest uppercase">
                    <Info size={16} /> Ver detalhes do projeto
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Instagram CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 text-center bg-surface border border-white/10 p-12 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#E1306C]/5 via-transparent to-[#E1306C]/5"></div>
          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            <div className="w-16 h-16 bg-[#E1306C]/10 text-[#E1306C] flex items-center justify-center mb-6 border border-[#E1306C]/20">
              <Instagram size={32} />
            </div>
            <h3 className="text-3xl font-[var(--font-display)] uppercase tracking-wide mb-4">
              SIGA-NOS PARA NÃO PERDER OS PRÓXIMOS TRABALHOS
            </h3>
            <p className="text-gray-400 mb-8 font-light leading-relaxed">
              Acompanhe o nosso dia a dia, processos detalhados e as transformações mais recentes diretamente no nosso Instagram.
            </p>
            <a 
              href="https://instagram.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-transparent border border-[#E1306C] text-[#E1306C] hover:bg-[#E1306C] hover:text-white px-8 py-4 font-heading font-bold uppercase tracking-widest transition-all inline-flex items-center gap-3"
            >
              <Instagram size={20} /> SEGUIR @RENEWGARAGE
            </a>
          </div>
        </motion.div>
      </div>

      {/* Modal - Imagem em destaque com Antes/Depois fictício usando as mesmas fotos ou dividindo (simplificado aqui como detalhes) */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-background/95 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-surface border border-white/10 overflow-hidden max-w-5xl w-full flex flex-col shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-center p-4 border-b border-white/10">
                <h3 className="text-2xl font-[var(--font-display)] uppercase tracking-wide">{selectedImage.title}</h3>
                <button 
                  onClick={() => setSelectedImage(null)}
                  className="p-2 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
              
              <div className="p-6 md:p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <span className="inline-block bg-red-500/10 text-red-400 text-xs font-heading font-bold tracking-widest uppercase px-3 py-1 mb-3 border border-red-500/30">ANTES</span>
                    <div className="overflow-hidden aspect-[4/3]">
                      <img src={selectedImage.before} className="w-full h-full object-cover" alt="Antes" />
                    </div>
                  </div>
                  <div>
                    <span className="inline-block bg-primary/10 text-primary-light text-xs font-heading font-bold tracking-widest uppercase px-3 py-1 mb-3 border border-primary/30">DEPOIS</span>
                    <div className="overflow-hidden aspect-[4/3]">
                      <img src={selectedImage.after} className="w-full h-full object-cover" alt="Depois" />
                    </div>
                  </div>
                </div>

                <div className="bg-background p-6 border border-white/10">
                  <h4 className="text-lg font-heading font-bold uppercase tracking-wider mb-2">Detalhes do Serviço:</h4>
                  <p className="text-gray-300 leading-relaxed mb-6">{selectedImage.description}</p>
                  
                  <a 
                    href={`https://wa.me/351900000000?text=Ol%C3%A1%20Renew%20Garage,%20gostaria%20de%20obter%20um%20resultado%20igual%20ao%20do%20${selectedImage.title}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-white text-background hover:bg-gray-200 px-6 py-3 font-heading font-bold tracking-widest uppercase transition-colors text-sm"
                  >
                    Quero um resultado igual
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
