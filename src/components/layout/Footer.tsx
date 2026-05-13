import { Link } from 'react-router-dom';
import { Car, MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-surface pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div>
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-none bg-primary flex items-center justify-center">
                <Car size={18} className="text-white" />
              </div>
              <span className="text-2xl font-[var(--font-display)] tracking-wide uppercase">Renew Garage</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              O seu centro de excelência em car detailing em Tavira. 
              Elevamos a estética do seu automóvel com técnicas premium e atenção ao detalhe.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-primary hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-bold uppercase tracking-wider text-lg mb-6">Links Rápidos</h4>
            <ul className="space-y-3">
              <li><Link to="/" className="text-gray-400 hover:text-white text-sm transition-colors">Página Inicial</Link></li>
              <li><Link to="/servicos" className="text-gray-400 hover:text-white text-sm transition-colors">Nossos Serviços</Link></li>
              <li><Link to="/galeria" className="text-gray-400 hover:text-white text-sm transition-colors">Galeria de Trabalhos</Link></li>
              <li><Link to="/contactos" className="text-gray-400 hover:text-white text-sm transition-colors">Fale Connosco</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold uppercase tracking-wider text-lg mb-6">Serviços Populares</h4>
            <ul className="space-y-3">
              <li className="text-gray-400 text-sm">Lavagem Detalhada</li>
              <li className="text-gray-400 text-sm">Polimento de Pintura</li>
              <li className="text-gray-400 text-sm">Proteção Cerâmica</li>
              <li className="text-gray-400 text-sm">Detailing Interior</li>
              <li className="text-gray-400 text-sm">Restauração de Óticas</li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold uppercase tracking-wider text-lg mb-6">Contactos</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">Tavira, Algarve<br/>Portugal</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary shrink-0" />
                <span className="text-gray-400 text-sm">+351 900 000 000</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary shrink-0" />
                <span className="text-gray-400 text-sm">info@renewgarage.pt</span>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="pt-8 border-t border-white/10 text-center md:flex md:justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Renew Garage. Todos os direitos reservados.</p>
          <div className="mt-4 md:mt-0 flex justify-center gap-6">
            <Link to="#" className="hover:text-gray-300">Termos</Link>
            <Link to="#" className="hover:text-gray-300">Privacidade</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
