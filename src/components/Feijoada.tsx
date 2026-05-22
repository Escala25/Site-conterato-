import { motion } from 'motion/react';
import { Flame } from 'lucide-react';

interface FeijoadaProps {
  onOpenReservation: () => void;
}

export default function Feijoada({ onOpenReservation }: FeijoadaProps) {
  return (
    <section className="py-24 bg-wine text-white" id="feijoada">
      <div className="container px-6 mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold font-medium tracking-[0.3em] uppercase text-xs mb-4 block underline decoration-gold underline-offset-8">Todo Sábado • 11h às 13h30</span>
            <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight text-white">FEIJOADA <br /><span className="italic text-gold">COMPLETA</span></h2>
            
            <p className="text-white/70 leading-relaxed mb-8 text-lg">
              A feijoada mais aguardada de Xanxerê. Buffet livre com toda a tradição, servido com carinho e o toque especial do nosso American Barbecue para elevar seu almoço de sábado.
            </p>
            
            <div className="bg-wine-dark/40 p-8 border-l-4 border-gold backdrop-blur-sm shadow-xl mb-10">
              <div className="flex items-center gap-3 mb-4">
                <Flame className="w-6 h-6 text-gold" />
                <h4 className="text-gold font-bold tracking-widest uppercase text-sm">American BBQ — Incluso 🔥</h4>
              </div>
              <ul className="space-y-4 text-sm text-white/80">
                <li className="flex gap-4">
                  <span className="text-gold font-bold">01</span>
                  <p><span className="text-white font-bold">Brisket Texano —</span> Peito bovino defumado +12h no estilo texano, ultra macio e suculento.</p>
                </li>
                <li className="flex gap-4">
                  <span className="text-gold font-bold">02</span>
                  <p><span className="text-white font-bold">Costelinha Suína</span> ao molho barbecue artesanal elaborado com especiarias secretas.</p>
                </li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 mt-12">
              <button
                onClick={onOpenReservation}
                className="px-10 py-4 bg-gold text-wine font-bold rounded-full hover:bg-gold-light transition-all shadow-xl shadow-black/20 uppercase tracking-widest text-xs"
              >
                Reservar Mesa para Sábado
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative max-w-[500px] mx-auto lg:ml-auto lg:mr-0"
          >
            <div className="aspect-[4/3] md:aspect-square rounded-2xl md:rounded-full overflow-hidden border-8 border-white/10 shadow-2xl relative group">
              <img 
                src="/assets/feijoada de sabado.jpeg" 
                alt="Nossa Feijoada" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500" />
              
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 -translate-y-8">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="relative z-10"
                >
                  <span className="block text-gold text-[10px] md:text-xs tracking-[0.4em] uppercase mb-2 font-bold font-sans drop-shadow-xl">Buffet Livre</span>
                  <div className="flex items-start justify-center drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]">
                    <span className="text-xl md:text-2xl mt-1 md:mt-2 mr-1 text-white font-serif">R$</span>
                    <span className="text-6xl md:text-8xl font-serif text-white font-bold leading-none">59</span>
                    <span className="text-xl md:text-2xl mt-1 text-gold font-serif">,90</span>
                  </div>
                  <div className="mt-4 pt-4 border-t border-gold/40 w-full max-w-[200px] mx-auto">
                    <span className="block text-[9px] md:text-[10px] uppercase tracking-widest text-white/90 drop-shadow-lg font-medium">Ou por quilo: R$ 89,90/kg</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
