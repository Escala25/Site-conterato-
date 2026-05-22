import { motion } from 'motion/react';
import { PackageOpen, Clock } from 'lucide-react';

const PIZZA_ITEMS = [
  "Bananinha (Doce)", "Chocolate c/ Morango", "Calabresa Gourmet", "4 Queijos", "Portuguesa Especial", "Marguerita", "Lombinho", "Coração"
];

interface PizzaProps {
  onOpenReservation: () => void;
}

export default function Pizza({ onOpenReservation }: PizzaProps) {
  return (
    <section className="py-24 bg-charcoal text-white" id="pizza">
      <div className="container px-6 mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold font-medium tracking-[0.3em] uppercase text-xs mb-4 block">Sexta e Sábado • Jantar</span>
          <h2 className="text-4xl md:text-5xl font-serif text-white"><span className="italic text-gold">Rodízio</span> de Pizza</h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-4 bg-wine p-10 rounded-sm flex flex-col justify-center shadow-2xl"
          >
            <div className="mb-8">
              <span className="block text-[10px] tracking-widest uppercase opacity-70 mb-2">Adulto</span>
              <span className="text-5xl font-serif text-gold">R$ 59,90</span>
              <span className="block text-[10px] tracking-widest uppercase opacity-60 mt-2">Por pessoa • Rodízio Completo</span>
            </div>
            <div className="mb-10">
              <span className="block text-[10px] tracking-widest uppercase opacity-70 mb-2">Criança (Até 10 anos)</span>
              <span className="text-3xl font-serif text-gold">R$ 29,90</span>
            </div>
            <div className="pt-8 border-t border-white/10">
              <div className="flex items-center gap-3 text-gold mb-2">
                <Clock className="w-4 h-4" />
                <span className="text-xs uppercase font-bold tracking-widest">A partir das 19h</span>
              </div>
              <p className="text-xs opacity-60">Delivery disponível para pizzas prontas e para assar em casa.</p>
            </div>
            <button
              onClick={onOpenReservation}
              className="mt-10 px-8 py-4 bg-gold text-wine font-bold rounded-full hover:bg-gold-light transition-all shadow-xl shadow-black/20 uppercase tracking-widest text-[10px]"
            >
              Reservar Mesa
            </button>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
            className="lg:col-span-8 bg-white/5 p-10 rounded-sm border border-white/5 backdrop-blur-sm"
          >
            <h3 className="text-2xl font-serif text-gold mb-8">Sabores e Acompanhamentos</h3>
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-10">
              <div>
                <h4 className="text-[10px] tracking-[0.3em] uppercase text-gold/60 mb-6 font-bold">Pizzas Selecionadas</h4>
                <div className="grid grid-cols-2 gap-4">
                  {PIZZA_ITEMS.map((pizza, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs">
                      <div className="w-1 h-1 bg-gold rounded-full" />
                      {pizza}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-[10px] tracking-[0.3em] uppercase text-gold/60 mb-6 font-bold">Acompanhamentos</h4>
                <ul className="space-y-3 text-xs opacity-70">
                  <li>• Mini pastel, bolinho de queijo e coxinha</li>
                  <li>• Batata, polenta e mandioca fritas</li>
                  <li>• Frango a passarinho & empanado</li>
                  <li>• Filé de tilápia à milanesa</li>
                  <li>• Churros de doce de leite</li>
                </ul>
              </div>
            </div>

            <div className="mt-12 p-4 bg-gold/10 rounded-sm flex items-center gap-4 border border-gold/20">
              <PackageOpen className="w-6 h-6 text-gold" />
              <p className="text-xs">
                <span className="text-gold font-bold">EXCLUSIVO:</span> Delivery de <span className="underline underline-offset-4">pizza para assar em casa</span> — o sabor do restaurante no seu forno.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
