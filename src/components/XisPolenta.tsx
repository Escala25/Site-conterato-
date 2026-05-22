import { motion } from 'motion/react';
import { Star, Flame, Utensils } from 'lucide-react';

export default function XisPolenta() {
  return (
    <section className="py-24 bg-bg text-text relative overflow-hidden" id="xis-polenta">
      <div className="container px-6 mx-auto">
        {/* Mobile Titles - Visible only on mobile before the image */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="lg:hidden mb-12"
        >
          <span className="text-gold font-medium tracking-[0.3em] uppercase text-xs mb-4 block underline decoration-gold underline-offset-8">Exclusividade da Casa</span>
          <h2 className="text-4xl font-serif text-text leading-tight font-bold mt-6">
            O lendário <br />
            <span className="italic text-gold">Xis Polenta</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 aspect-square rounded-2xl overflow-hidden shadow-2xl border-8 border-card">
              <img 
                src="/assets/xis polenta.jpeg" 
                alt="Xis Polenta Exclusivo" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Decorações */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-gold/10 rounded-full blur-3xl z-0" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-wine/10 rounded-full blur-3xl z-0" />
            
            <motion.div 
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -top-4 -right-12 z-20 bg-wine text-white p-4 rounded-lg shadow-xl border border-gold/30 hidden md:block"
            >
              <div className="text-center">
                <span className="block text-2xl font-bold">100%</span>
                <span className="text-[10px] uppercase tracking-widest font-medium">Artesanal</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="hidden lg:block">
              <span className="text-gold font-medium tracking-[0.3em] uppercase text-xs mb-4 block underline decoration-gold underline-offset-8">Exclusividade da Casa</span>
              <h2 className="text-4xl md:text-6xl font-serif mb-8 text-text leading-tight font-bold mt-6">
                O lendário <br />
                <span className="italic text-gold">Xis Polenta</span>
              </h2>
            </div>
            
            <div className="space-y-6 text-text/70 leading-relaxed mb-10 text-lg mt-8 lg:mt-0">
              <p>
                Uma criação única da Família Conterato que une a tradição da polenta frita crocante com o sabor irresistível do xis gaúcho. 
              </p>
              <p>
                Nossa polenta é preparada com milho selecionado, frita até atingir o ponto perfeito de crocância por fora e maciez por dentro, recheada com ingredientes frescos e temperos secretos da vovó.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 mb-10">
              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                  <Star className="w-6 h-6 fill-gold" />
                </div>
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-wider">Favorito</h4>
                  <p className="text-xs opacity-60 uppercase">O mais pedido</p>
                </div>
              </div>
              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                  <Flame className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-wider">Sabor Intenso</h4>
                  <p className="text-xs opacity-60 uppercase">Receita Original</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="https://meu-cardapio.pedidos10.com.br/conterato"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-wine text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest text-xs shadow-2xl hover:bg-wine-dark transition-all flex items-center justify-center gap-2"
              >
                <Utensils className="w-4 h-4" />
                Pedir agora
              </a>
              <div className="px-10 py-4 rounded-full border border-gold/30 flex items-center justify-center gap-2">
                <span className="text-gold font-bold">R$ 49,90</span>
                <span className="text-[10px] uppercase opacity-40">Combo Completo</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
