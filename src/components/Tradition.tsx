import { motion } from 'motion/react';

export default function Tradition() {
  return (
    <section className="py-24 bg-bg text-text overflow-hidden" id="tradicao">
      <div className="container px-6 mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 aspect-[4/5] rounded-sm overflow-hidden shadow-2xl border-8 border-card">
              <img 
                src="/assets/fachada restaurante.jpeg" 
                alt="Fachada Família Conterato" 
                className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-700 hover:scale-105"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-wine/5 -z-0 rounded-full blur-3xl opacity-50" />
            
            <motion.div 
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className="absolute -top-8 -left-8 bg-wine text-white p-8 rounded-sm shadow-2xl z-20"
            >
              <span className="block text-4xl font-serif mb-1 text-gold">1994</span>
              <span className="text-xs tracking-widest uppercase opacity-70">Fundação</span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold font-medium tracking-[0.3em] uppercase text-xs mb-4 block underline decoration-gold underline-offset-8">
              Nossa História
            </span>
            <h2 className="text-4xl md:text-6xl font-serif mb-8 text-text leading-tight font-bold">
              Três décadas de <br />
              <span className="italic text-gold">sabor e tradição</span>
            </h2>
            <div className="space-y-6 text-text/70 leading-relaxed mb-10 text-lg">
              <p>
                O Restaurante Família Conterato nasceu em 1994 com uma missão simples: cozinhar com amor e servir com cuidado. O que começou como um pequeno projeto familiar se tornou referência em Xanxerê e região.
              </p>
              <p>
                Nossa cozinha une a tradição italiana às raízes gaúchas e ao autêntico American Barbecue. Cada prato carrega décadas de receitas, memórias e o calor de uma família que acredita que a melhor refeição é a que reúne pessoas.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gold/10">
              <div className="text-center md:text-left">
                <span className="block text-3xl font-serif text-text font-bold">30+</span>
                <span className="text-[10px] tracking-widest uppercase opacity-60">Anos de História</span>
              </div>
              <div className="text-center md:text-left">
                <span className="block text-3xl font-serif text-text font-bold">700+</span>
                <span className="text-[10px] tracking-widest uppercase opacity-60">Avaliações Google</span>
              </div>
              <div className="text-center md:text-left">
                <span className="block text-3xl font-serif text-text font-bold">90</span>
                <span className="text-[10px] tracking-widest uppercase opacity-60">Pessoas / Capacidade</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
