import { motion } from 'motion/react';

const SERVICES = [
  "Almoço Executivo", "Rodízio de Pizza", "Feijoada Completa", "American BBQ", 
  "X-Polenta®", "Churrasco de Domingo", "Buffet de Massas", "Eventos Privados",
  "Marmitas Delivery", "Tradição Italiana"
];

export default function Marquee() {
  return (
    <div className="py-4 bg-forest border-y border-gold/20 overflow-hidden relative" id="services-marquee">
      <div className="marquee-content whitespace-nowrap flex gap-12">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex gap-12 shrink-0 items-center">
            {SERVICES.map((service, index) => (
              <div key={index} className="flex items-center gap-4">
                <span className="text-gold text-sm font-medium tracking-widest uppercase">
                  {service}
                </span>
                <span className="w-1.5 h-1.5 bg-gold rotate-45" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
