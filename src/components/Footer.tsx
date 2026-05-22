import { motion } from 'motion/react';
import { Instagram, Facebook, Phone, MapPin, Clock, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-wine text-white pt-24 pb-12 border-t border-gold/20" id="contato">
      <div className="container px-6 mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1 lg:col-span-1">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-white p-2 rounded-full flex items-center justify-center border border-gold/30 overflow-hidden">
                <img 
                  src="/assets/logo.jpg" 
                  alt="Logo Família Conterato" 
                  className="w-full h-full object-contain"
                />
              </div>
              <h3 className="text-xl font-bold uppercase tracking-tighter">Família <span className="text-gold">Conterato</span></h3>
            </div>
            <p className="text-sm opacity-50 leading-relaxed mb-8">
              Tradição gastronômica em Xanxerê desde 1994. Unindo o melhor da cozinha brasileira, italiana e o autêntico BBQ Americano.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.instagram.com/familiaconterato/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:text-wine transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://www.facebook.com/familiaconterato/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:text-wine transition-all"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-[0.3em] uppercase text-gold mb-8">Links Rápidos</h4>
            <ul className="space-y-4 text-sm opacity-60">
              <li><a href="#hero" className="hover:text-gold transition-colors">Início</a></li>
              <li><a href="#cardapio" className="hover:text-gold transition-colors">Cardápio</a></li>
              <li><a href="#tradicao" className="hover:text-gold transition-colors">Nossa História</a></li>
              <li><a href="#delivery" className="hover:text-gold transition-colors">Delivery</a></li>
              <li><a href="#eventos" className="hover:text-gold transition-colors">Eventos</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-[0.3em] uppercase text-gold mb-8">Onde Estamos</h4>
            <div className="space-y-6 text-sm opacity-60">
              <div className="flex gap-4">
                <MapPin className="w-5 h-5 text-gold flex-shrink-0" />
                <p>La Salle, Xanxerê - SC <br /> CEP 89820-000</p>
              </div>
              <div className="flex gap-4">
                <Phone className="w-5 h-5 text-gold flex-shrink-0" />
                <p>(49) 99616-7398</p>
              </div>
              <a 
                href="https://maps.app.goo.gl/3NUC2axwCQSapj1w5" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-gold text-xs font-bold uppercase tracking-widest hover:underline"
              >
                Abrir no Maps <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-[0.3em] uppercase text-gold mb-8">Horários</h4>
            <div className="space-y-6 text-sm opacity-60 font-sans">
              <div className="flex gap-4">
                <Clock className="w-5 h-5 text-gold flex-shrink-0" />
                <div>
                  <p className="font-bold text-white opacity-100 text-xs">ALMOÇO</p>
                  <p className="text-xs">Seg a Dom • 11h às 13h30</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock className="w-5 h-5 text-gold flex-shrink-0" />
                <div>
                  <p className="font-bold text-white opacity-100 text-xs">JANTAR (PIZZAS)</p>
                  <p className="text-xs">Sex e Sáb • 19h às 22h00</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase font-bold tracking-widest opacity-40">
          <p>© {new Date().getFullYear()} Família Conterato. Todos os direitos reservados.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
