import { motion } from 'motion/react';
import { Gift, Beef, Waves, Utensils, Dessert, Check, ShoppingBag } from 'lucide-react';

const HIGHLIGHTS = [
  { icon: <Gift />, title: "Cortesia na Chegada", desc: "Tira-gosto, caipirinha e cachaça artesanal esperando por você." },
  { icon: <Beef />, title: "Churrasco & BBQ", desc: "Alcatra e costelão no ponto certo, mais American BBQ defumado." },
  { icon: <Waves />, title: "Frutos do Mar", desc: "Salmão e camarão à milanesa com qualidade excepcional." },
  { icon: <Utensils />, title: "Aves & Linguiças", desc: "Galeto, coração de frango e linguiça suína com tempero caseiro." },
  { icon: <Dessert />, title: "Buffet de Sobremesas", desc: "Variedade de doces caseiros e café para fechar com chave de ouro." },
  { icon: <ShoppingBag />, title: "Massas & Risotos", desc: "Pratos quentes elaborados com sabor da tradição italiana." }
];

interface SundayLunchProps {
  onOpenReservation: () => void;
}

export default function SundayLunch({ onOpenReservation }: SundayLunchProps) {
  return (
    <section className="py-24 bg-bg text-text" id="domingo">
      <div className="container px-6 mx-auto">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <span className="text-gold font-medium tracking-[0.3em] uppercase text-xs mb-4 block underline decoration-gold underline-offset-8">Domingo • 11h às 13h30</span>
          <h2 className="text-4xl md:text-6xl font-serif text-text mt-6 mb-4">O almoço mais <span className="italic text-gold">especial</span> da semana</h2>
          <p className="text-xl md:text-2xl font-serif opacity-70 italic mb-10">Almoço de Domingo</p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-8 md:gap-16 py-8 border-y border-gold/10">
            <div className="flex flex-col items-center">
              <span className="text-gold text-xs tracking-widest uppercase mb-1">Buffet Livre / Pessoa</span>
              <span className="text-4xl md:text-5xl font-serif text-text font-bold">R$ 79,90</span>
            </div>
            <div className="hidden sm:block w-px h-16 bg-gold/20 self-center" />
            <div className="flex flex-col items-center">
              <span className="text-gold text-xs tracking-widest uppercase mb-1">Por Quilo (kg)</span>
              <span className="text-4xl md:text-5xl font-serif text-text font-bold">R$ 99,90</span>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8">
          {HIGHLIGHTS.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 rounded-sm hover:bg-card hover:shadow-2xl transition-all border border-transparent hover:border-gold/10"
            >
              <div className="w-14 h-14 bg-gold/10 text-gold flex items-center justify-center rounded-full mb-6 group-hover:bg-wine group-hover:text-white transition-all duration-500 shadow-sm">
                {item.icon}
              </div>
              <h4 className="text-xl font-serif text-text mb-3 font-bold">{item.title}</h4>
              <p className="text-sm opacity-70 leading-relaxed text-text/80">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mt-16 text-center"
        >
          <button 
            onClick={onOpenReservation}
            className="px-12 py-5 bg-wine text-white font-bold rounded-full shadow-2xl hover:bg-wine-dark transition-all scale-100 hover:scale-105 active:scale-95 uppercase tracking-widest text-sm"
          >
            Reservar Mesa para Domingo
          </button>
        </motion.div>
      </div>
    </section>
  );
}
