import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Shield, Sparkles, Droplets, ArrowRight, Star, ChevronRight, Check } from 'lucide-react';
import BeforeAfterSlider from '../components/ui/BeforeAfterSlider';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-background/80 z-10"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent z-10 w-full md:w-3/4"></div>
          <img 
            src="https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=2070&auto=format&fit=crop" 
            alt="Car detailing perfection" 
            className="w-full h-full object-cover object-center grayscale-[20%]"
          />
        </div>
        
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className=" max-w-3xl"
          >
            <h1 className="text-6xl md:text-8xl font-[var(--font-display)] uppercase tracking-wide leading-[0.9] mb-8 text-white">
              A PERFEIÇÃO <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-white">
                QUE O SEU CARRO MERECE.
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed max-w-xl font-light">
              Transformamos máquinas. Restauramos o orgulho de conduzir com técnicas avançadas de polimento e proteção cerâmica no Algarve.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="https://wa.me/351900000000?text=Ol%C3%A1%20Renew%20Garage,%20gostaria%20de%20agendar%20uma%20avalia%C3%A7%C3%A3o!" target="_blank" rel="noopener noreferrer" className="bg-primary hover:bg-primary-light text-white px-10 py-5 font-heading font-bold uppercase tracking-widest text-center transition-all flex items-center justify-center gap-3 border border-primary hover:border-primary-light">
                AGENDAR AVALIAÇÃO
                <ArrowRight size={20} />
              </a>
              <Link to="/galeria" className="bg-transparent hover:bg-white/5 text-white border border-white/20 px-10 py-5 font-heading font-bold uppercase tracking-widest text-center transition-all flex items-center justify-center">
                VER TRABALHOS
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Banner */}
      <div className="bg-surface border-b border-white/5 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/10 text-center">
            <div className="px-4">
              <h3 className="text-3xl font-[var(--font-display)] text-primary-light mb-1">5+</h3>
              <p className="text-xs font-heading tracking-widest uppercase text-gray-400">ANOS EXPERIÊNCIA</p>
            </div>
            <div className="px-4">
              <h3 className="text-3xl font-[var(--font-display)] text-primary-light mb-1">500+</h3>
              <p className="text-xs font-heading tracking-widest uppercase text-gray-400">VIATURAS ENTREGUES</p>
            </div>
            <div className="px-4">
              <h3 className="text-3xl font-[var(--font-display)] text-primary-light mb-1">100%</h3>
              <p className="text-xs font-heading tracking-widest uppercase text-gray-400">SATISFAÇÃO</p>
            </div>
            <div className="px-4 hidden md:block">
              <div className="flex justify-center mb-2">
                {[1,2,3,4,5].map(i => <Star key={i} size={18} className="text-primary-light fill-primary-light" />)}
              </div>
              <p className="text-xs font-heading tracking-widest uppercase text-gray-400">TOP RATED PORTUGAL</p>
            </div>
          </div>
        </div>
      </div>

      {/* Services / Approach - Sharp Edges */}
      <section className="py-24 relative bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-5xl font-[var(--font-display)] tracking-wide uppercase mb-4">A Nossa <span className="text-primary-light">Abordagem</span></h2>
            <p className="text-gray-400 max-w-xl text-lg font-light">Sem atalhos. Tratamos cada veículo com rigor cirúrgico e produtos de topo mundial.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <Sparkles className="text-primary-light w-8 h-8" />,
                title: "CORREÇÃO DE PINTURA",
                desc: "Polimento de alta precisão. Removemos swirls, riscos e oxidação, devolvendo um brilho profundo superior ao estado de fábrica."
              },
              {
                icon: <Shield className="text-primary-light w-8 h-8" />,
                title: "PROTEÇÃO CERÂMICA",
                desc: "Escudo tecnológico invisível. Repele água, sujidade e protege contra raios UV e químicos agressivos por anos."
              },
              {
                icon: <Droplets className="text-primary-light w-8 h-8" />,
                title: "HIGIENIZAÇÃO INTERIOR",
                desc: "Descontaminação e hidratação total do habitáculo. Tratamento de peles e restauro de plásticos com certificação."
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-surface border border-white/5 p-10 hover:border-primary-light transition-colors group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                  <span className="text-8xl font-[var(--font-display)]">0{i+1}</span>
                </div>
                <div className="w-16 h-16 bg-background border border-white/10 flex items-center justify-center mb-8 relative z-10 transition-transform group-hover:-translate-y-2">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-heading font-bold tracking-wide mb-4 uppercase relative z-10 text-white">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed font-light relative z-10">{feature.desc}</p>
                <div className="mt-8 relative z-10">
                  <Link to="/servicos" className="text-primary-light font-heading font-bold uppercase tracking-widest text-sm flex items-center gap-2 hover:text-white transition-colors">
                    SABER MAIS <ChevronRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-surface border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex gap-16 items-center">
            <div className="lg:w-1/2 mb-12 lg:mb-0">
               <h2 className="text-5xl font-[var(--font-display)] tracking-wide uppercase mb-6">O Nosso <br/><span className="text-primary-light">Processo</span></h2>
               <p className="text-gray-400 text-lg mb-8 font-light leading-relaxed">
                 O detailing não é uma lavagem de estrada. É um processo metódico de restauração e conservação de arte automóvel.
               </p>
               
               <div className="space-y-8">
                 {[
                   { step: "01", title: "AVALIAÇÃO TÉCNICA", desc: "Medição de espessuras de verniz e inspeção com luz de detalhe." },
                   { step: "02", title: "PREPARAÇÃO CIRÚRGICA", desc: "Lavagem purificante, descontaminação química e mecânica (Clay bar)." },
                   { step: "03", title: "EXECUÇÃO AO DETALHE", desc: "Correção de defeitos e aplicação de proteção nano-cerâmica." },
                   { step: "04", title: "ENTREGA & INSPEÇÃO", desc: "Verificação final rigorosa sob luz solar e estúdio antes da entrega." }
                 ].map((p, idx) => (
                   <div key={idx} className="flex gap-6">
                     <div className="text-primary-light font-[var(--font-display)] text-3xl mt-1">{p.step}</div>
                     <div>
                       <h4 className="font-heading font-bold uppercase tracking-wider text-xl mb-2">{p.title}</h4>
                       <p className="text-gray-400 font-light">{p.desc}</p>
                     </div>
                   </div>
                 ))}
               </div>
            </div>
            <div className="lg:w-1/2">
              <div className="aspect-[4/5] bg-background border border-white/10 relative overflow-hidden group">
                <img src="https://images.unsplash.com/photo-1605515298946-d062f2e9da53?q=80&w=1500&auto=format&fit=crop" className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700" alt="Detailing Process" />
                <div className="absolute inset-0 border-[10px] border-surface mix-blend-overlay"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mini Before/After Gallery */}
      <section className="py-24 relative overflow-hidden bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-5xl font-[var(--font-display)] tracking-wide uppercase mb-4">A Prova <span className="text-primary-light">Final</span></h2>
              <p className="text-gray-400 text-lg font-light max-w-xl">Veja a diferença brutal que as nossas técnicas de correção de pintura conseguem atingir.</p>
            </div>
            <Link to="/galeria" className="text-white border px-6 py-3 font-heading font-bold uppercase tracking-widest text-sm hover:bg-white hover:text-black transition-colors flex items-center gap-2">
              EXPLORAR PORTFÓLIO <ChevronRight size={16} />
            </Link>
          </div>

          <div className="max-w-4xl mx-auto">
            <BeforeAfterSlider 
              beforeImage="https://images.unsplash.com/photo-1552930294-6b595f4c2974?q=80&w=1500&auto=format&fit=crop"
              afterImage="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=1500&auto=format&fit=crop"
              beforeLabel="Antes (Oxidado)"
              afterLabel="Depois (Corrigido)"
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-surface border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <h2 className="text-5xl font-[var(--font-display)] tracking-wide uppercase mb-16 text-center">
            A VOZ DOS <span className="text-primary-light">CLIENTES</span>
           </h2>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             {[
               { name: "Micael Santos", car: "BMW M3", text: "Trabalho excecional. Fizeram uma correção de pintura que eu achava impossível. O carro parece saído do stand ontem." },
               { name: "João Pedro", car: "Porsche 911", text: "Profissionalismo do mais alto nível no Algarve. O tratamento cerâmico é surreal e a facilidade nas lavagens é notória." },
               { name: "Tiago Silva", car: "Audi RS6", text: "Mudaram completamente o interior do meu carro. O cheiro de novo e a hidratação da pele deixaram-me sem palavras." }
             ].map((review, i) => (
               <div key={i} className="bg-background border border-white/10 p-8">
                 <div className="flex text-primary-light mb-6">
                   {[1,2,3,4,5].map(s => <Star key={s} size={16} className="fill-primary-light" />)}
                 </div>
                 <p className="text-gray-300 font-light italic mb-8">"{review.text}"</p>
                 <div className="border-t border-white/10 pt-4 mt-auto">
                   <h5 className="font-heading font-bold uppercase tracking-wider">{review.name}</h5>
                   <p className="text-sm text-gray-500 font-heading tracking-widest uppercase">{review.car}</p>
                 </div>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative bg-primary-dark overflow-hidden border-t border-primary/20">
        <div className="absolute inset-0 bg-primary/20 z-0"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=2070&auto=format&fit=crop')] opacity-10 mix-blend-overlay object-cover"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl md:text-7xl font-[var(--font-display)] tracking-wide uppercase mb-8">
            PROCURA O <span className="text-primary-light">MÁXIMO</span> BRILHO?
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto font-light">
            Não comprometa o aspeto do seu investimento. Traga a sua máquina e eleve a estética automóvel a um novo patamar.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://wa.me/351900000000?text=Ol%C3%A1%20Renew%20Garage,%20gostaria%20de%20pedir%20um%20or%C3%A7amento." target="_blank" rel="noopener noreferrer" className="bg-white text-background px-12 py-5 font-heading font-bold uppercase tracking-widest text-lg hover:bg-gray-200 transition-colors inline-flex items-center justify-center gap-3">
              PEDIR ORÇAMENTO
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
