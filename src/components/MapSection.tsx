import { motion } from 'motion/react';
import { MapPin, Phone, Clock, Star, Navigation, Maximize2 } from 'lucide-react';

export default function MapSection() {
  return (
    <section className="py-24 bg-bg text-text" id="localizacao">
      <div className="container px-6 mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold font-medium tracking-[0.3em] uppercase text-xs mb-4 block underline decoration-gold underline-offset-8">Localização</span>
          <h2 className="text-4xl md:text-5xl font-serif text-text mt-6 leading-tight">Como nos <span className="italic">encontrar</span></h2>
        </div>

        <div className="max-w-6xl mx-auto bg-card rounded-sm shadow-2xl overflow-hidden flex flex-col lg:flex-row border border-gold/10">
          {/* Info Side */}
          <div className="lg:w-1/3 p-8 md:p-12 bg-card flex flex-col justify-between order-2 lg:order-1">
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-gold/5 rounded-sm flex items-center justify-center flex-shrink-0 border border-gold/10">
                  <MapPin className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="font-bold text-text text-sm uppercase tracking-wider mb-1">La Salle, Xanxerê - SC</h4>
                  <p className="text-xs text-text/60 leading-relaxed uppercase">
                    CEP 89820-000
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 bg-gold/5 rounded-sm flex items-center justify-center flex-shrink-0 border border-gold/10">
                  <Phone className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="font-bold text-text text-sm uppercase tracking-wider mb-1">(49) 99616-7398</h4>
                  <p className="text-xs text-text/60 leading-relaxed uppercase">
                    WhatsApp para Reservas e Pedidos
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 bg-gold/5 rounded-sm flex items-center justify-center flex-shrink-0 border border-gold/10">
                  <Clock className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <h4 className="font-bold text-text text-sm uppercase tracking-wider mb-1">Horários de Atendimento</h4>
                  <div className="text-xs text-text/60 leading-relaxed uppercase space-y-1">
                    <p>Almoço: Seg a Dom • 11h às 13h30</p>
                    <p>Jantar: Sex e Sáb • 19h às 22h00</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 bg-gold/5 rounded-sm flex items-center justify-center flex-shrink-0 border border-gold/10">
                  <Star className="w-5 h-5 text-gold" />
                </div>
                <div className="flex flex-col">
                  <h4 className="font-bold text-text text-sm uppercase tracking-wider mb-1">4.3 de 5 Estrelas</h4>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-3 h-3 ${i < 4 ? 'fill-gold text-gold' : 'text-gold/30'}`} />
                    ))}
                    <span className="text-[10px] text-text/40 ml-2 uppercase">Mais de 700 Avaliações</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-col gap-3">
              <a 
                href="https://www.google.com/maps/dir//La+Salle,+Xanxer%C3%AA+-+SC,+89820-000/@-26.8778401,-52.404505,17z" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full bg-wine text-white py-4 px-6 rounded-sm font-bold uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 hover:bg-wine-dark transition-all"
              >
                <Navigation className="w-4 h-4" />
                Abrir no Google Maps
              </a>
              <a 
                href="https://waze.com/ul?ll=-26.8778401,-52.404505&navigate=yes" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full bg-bg text-text py-4 px-6 rounded-sm font-bold uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 hover:bg-gold/10 border border-gold/20 transition-all"
              >
                <Maximize2 className="w-4 h-4" />
                Abrir no Waze
              </a>
            </div>
          </div>

          {/* Map Side */}
          <div className="lg:w-2/3 h-[400px] lg:h-auto order-1 lg:order-2">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1773.0!2d-52.404505!3d-26.8778401!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94e4b105f8892f3b%3A0x7d0a2f4c3d4f506e!2sLa%20Salle%2C%20Xanxer%C3%AA%20-%20SC%2C%2089820-000!5e0!3m2!1spt-BR!2sbr!4v1715549000000!5m2!1spt-BR!2sbr" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps"
              className="grayscale-[0.2] contrast-[1.1] brightness-[0.9]"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
