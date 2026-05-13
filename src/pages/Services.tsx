import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Services() {
  const services = [
    {
      id: "lavagem-simples",
      title: "Lavagem Simples",
      price: "Desde 35€",
      desc: "Lavagem de manutenção rápida, entregue em cerca de 3 horas.",
      image: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=800&auto=format&fit=crop",
      features: [
        "Pré Lavagem",
        "Lavagem Manual",
        "Lavagem de jantes",
        "Secagem com toalha",
        "Aspiração simples de interior",
        "Limpeza simples de plásticos",
        "Limpeza de vidros",
        "Condicionador de Pneus"
      ]
    },
    {
      id: "lavagem-detalhada",
      title: "Lavagem Detalhada",
      price: "Desde 60€",
      desc: "Limpeza minuciosa com descontaminação e proteção inicial, entregue em cerca de 6 horas.",
      image: "https://plus.unsplash.com/premium_photo-1661338600122-eb7bf7228800?q=80&w=800&auto=format&fit=crop",
      features: [
        "Lavagem Exterior 3 Ph (2 pré lavagens + lavagem Manual)",
        "Lavagem de jantes e das molduras das portas",
        "Secagem a ar e aspiração detalhada do interior",
        "Lavagem de tapetes",
        "Lavagem detalhada dos plásticos e aplicação de proteção UV",
        "Limpeza de vidros e condicionador de pneus",
        "Aplicação de selante hidrofóbico na pintura"
      ]
    },
    {
      id: "lavagem-premium",
      title: "Lavagem Premium",
      price: "Desde 130€",
      desc: "A experiência completa de lavagem interior e exterior, com foco nos estofos. Entregue em cerca de 2 dias. Manutenção mensal disponível desde 50€ para clientes que efetuaram premium/detalhada.",
      image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=800&auto=format&fit=crop",
      features: [
        "Lavagem Exterior 3 Ph (2 pré lavagens + lavagem Manual)",
        "Lavagem de jantes e molduras das portas",
        "Secagem a ar, aspiração detalhada e lavagem de estofos",
        "Lavagem detalhada de plásticos interiores com proteção UV",
        "Lavagem de tapetes e limpeza completa de vidros",
        "Condicionador de pneus",
        "Aplicação de selante hidrofóbico na pintura"
      ]
    },
    {
      id: "polimento-onestep",
      title: "Polimento One Step",
      price: "Desde 180€",
      desc: "Polimento de brilho que remove até 50% das imperfeições. Entregue em cerca de 2 dias.",
      image: "https://images.unsplash.com/photo-1605515298946-d062f2e9da53?q=80&w=800&auto=format&fit=crop",
      features: [
        "Lavagem Exterior 3 Ph (2 pré lavagens + lavagem Manual)",
        "Lavagem de jantes e molduras das portas",
        "Secagem a ar",
        "Descontaminação química e mecânica da pintura",
        "Polimento de brilho (remoção até 50%)",
        "Proteções opcionais: Cera ou Cerâmica"
      ]
    },
    {
      id: "correcao-pintura",
      title: "Correção de Pintura",
      price: "Sob consulta",
      desc: "Remoção profunda de imperfeições com polimento detalhado. Entregue em cerca de 1 semana.",
      image: "https://images.unsplash.com/photo-1552930294-6b595f4c2974?q=80&w=800&auto=format&fit=crop",
      features: [
        "Lavagem Exterior 3 Ph e lavagem de jantes",
        "Lavagem das molduras das portas e secagem a ar",
        "Descontaminação química e mecânica da pintura",
        "Polimento de 3 etapas (remoção até 80% das imperfeições)",
        "Proteções opcionais: Cera ou Cerâmica"
      ]
    },
    {
      id: "polimento-farois",
      title: "Polimento de Faróis",
      price: "50€",
      desc: "Recuperação do aspeto e funcionalidade dos faróis, eliminando a cor amarelada. Entregue em cerca de 4 horas.",
      image: "https://plus.unsplash.com/premium_photo-1664300366629-9e8cbbbeff2b?q=80&w=800&auto=format&fit=crop",
      features: [
        "Lixagem do farol",
        "Polimento 3 etapas",
        "Proteção opcional: Cerâmica ou PPF"
      ]
    },
    {
      id: "descontaminacao",
      title: "Descontaminação da Pintura",
      price: "Desde 100€",
      desc: "Remoção de impurezas encrostadas na pintura que a lavagem normal não remove.",
      image: "https://images.unsplash.com/photo-1536244671404-fc5f1595187e?q=80&w=800&auto=format&fit=crop",
      features: [
        "Lavagem Exterior 3 Ph (2 pré lavagens + lavagem Manual)",
        "Descontaminação química e mecânica da pintura",
        "Repelente de vidros"
      ]
    },
    {
      id: "lavagem-estofos",
      title: "Lavagem de Estofos",
      price: "30€ a 60€",
      desc: "Higienização profunda dos estofos em tecido ou pele para um interior purificado.",
      image: "https://images.unsplash.com/photo-1610444317180-205c6d36e2f1?q=80&w=800&auto=format&fit=crop",
      features: [
        "Apenas Frente / Trás - 30€",
        "Todos os lugares - 60€"
      ]
    },
    {
      id: "restauro",
      title: "Serviços de Restauro",
      price: "Valores Variáveis",
      desc: "Recuperação de componentes específicos do seu veículo para um acabamento perfeito.",
      image: "https://images.unsplash.com/photo-1605658607316-24b89ebcc4bc?q=80&w=800&auto=format&fit=crop",
      features: [
        "Couro - Sob consulta",
        "Faróis - 60€",
        "Remoção de Riscos - Sob consulta",
        "Remoção de lettering - Desde 40€",
        "Pintura das pinças de travão - Desde 150€"
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-[var(--font-display)] tracking-wide uppercase mb-6"
          >
            Serviços <span className="text-primary-light">Premium</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-400"
          >
            Oferecemos uma gama completa de serviços de estética automóvel, adaptada às necessidades específicas de cada veículo.
          </motion.p>
        </div>

        {/* Services List */}
        <div className="space-y-24">
          {services.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col lg:flex-row gap-12 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              
              {/* Image */}
              <div className="w-full lg:w-1/2">
                <div className="relative overflow-hidden aspect-[4/3] w-full border border-white/10 shadow-2xl">
                  <div className="absolute inset-0 bg-background/20 z-10 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"></div>
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="w-full lg:w-1/2">
                <div className="inline-block bg-primary/10 border border-primary px-4 py-1.5 text-primary-light font-heading font-bold tracking-widest uppercase text-sm mb-6">
                  {service.price}
                </div>
                <h2 className="text-3xl md:text-4xl font-heading font-bold uppercase tracking-wider mb-4">{service.title}</h2>
                <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                  {service.desc}
                </p>

                <h3 className="text-xl font-heading font-bold uppercase tracking-wider mb-4 text-white">O que está incluído:</h3>
                <ul className="space-y-3 mb-10">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 size={20} className="text-primary mt-0.5 shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <a 
                  href={`https://wa.me/351900000000?text=Ol%C3%A1%20Renew%20Garage,%20gostaria%20de%20pedir%20um%20or%C3%A7amento%20para%20o%20servi%C3%A7o:%20${service.title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary hover:bg-primary-light text-white px-8 py-4 font-heading font-bold tracking-widest uppercase transition-colors inline-flex items-center gap-2"
                >
                  Pedir Orçamento <ArrowRight size={18} />
                </a>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Custom Service CTA */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-32 bg-surface border border-white/10 p-10 md:p-16 text-center max-w-4xl mx-auto"
        >
          <h2 className="text-4xl font-[var(--font-display)] tracking-wide uppercase mb-4">Precisa de um serviço à medida?</h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Seja para motos, barcos, frotas, ou preparações para venda/eventos. Descreva o que necessita e faremos um plano customizado.
          </p>
          <a 
            href="https://wa.me/351900000000?text=Ol%C3%A1%20Renew%20Garage,%20gostaria%20de%20falar%20com%20a%20equipa%20sobre%20um%20servi%C3%A7o%20%C3%A0%20medida."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-background hover:bg-gray-200 px-8 py-4 font-heading font-bold uppercase tracking-widest transition-colors inline-block"
          >
            Falar com a Equipa
          </a>
        </motion.div>

      </div>
    </div>
  );
}
