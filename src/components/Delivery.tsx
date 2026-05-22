import { motion } from 'motion/react';
import { Smartphone, MapPin, Pizza, ShoppingCart, Bike, Clock } from 'lucide-react';

export default function Delivery() {
  return (
    <section className="py-24 bg-card text-text" id="delivery">
      <div className="container px-6 mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-gold font-medium tracking-[0.3em] uppercase text-xs mb-4 block underline decoration-gold underline-offset-8">Delivery</span>
          <h2 className="text-4xl md:text-5xl font-serif text-text mt-8">Peça o Conterato na <span className="italic text-gold">sua casa</span></h2>
          <p className="opacity-70 text-text mt-6 text-lg max-w-2xl mx-auto">Saboreie nossos pratos favoritos sem sair de casa. Delivery rápido e prático todos os dias no almoço e sextas/sábados no jantar.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            { 
              icon: <MapPin className="w-8 h-8" />, 
              title: "Marmitas Personalizadas", 
              note: "Ter a Dom • Almoço", 
              desc: "Monte sua marmita com os itens do nosso buffet do dia direto pelo app." 
            },
            { 
              icon: <Pizza className="w-8 h-8" />, 
              title: "Delivery de Pizzas", 
              note: "Sex & Sáb • Após 19h", 
              desc: "Atenção: Pizzas disponíveis exclusivamente nas noites de sexta e sábado." 
            },
            { 
              icon: <Smartphone className="w-8 h-8" />, 
              title: "X-Polenta® Delivery", 
              note: "Todos os dias", 
              desc: "Nosso hambúrguer exclusivo entregue quentinho onde você estiver." 
            }
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="p-10 bg-background rounded-sm border border-gold/10 group hover:border-gold/30 transition-all text-center shadow-sm hover:shadow-xl"
            >
              <div className="w-14 h-14 bg-wine/5 text-gold flex items-center justify-center rounded-full mx-auto mb-8 shadow-sm group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h4 className="text-xl font-serif text-text mb-2 font-bold">{item.title}</h4>
              <span className="inline-block text-[9px] font-bold tracking-widest uppercase py-1 px-3 bg-gold/10 text-gold rounded-full mb-4">
                {item.note}
              </span>
              <p className="text-sm opacity-60 text-text/70">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-wine rounded-3xl overflow-hidden shadow-2xl border border-gold/20"
        >
          {/* Background Decorative Elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl pointer-events-none" />
          
          <div className="relative z-10 p-8 md:p-16 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-gold/10 text-gold px-4 py-1.5 rounded-full border border-gold/20 mb-6 uppercase tracking-[0.2em] text-[10px] font-bold">
                <Bike className="w-4 h-4" />
                Entrega Rápida & Segura
              </div>
              
              <h3 className="text-4xl md:text-6xl font-serif text-white mb-6 leading-tight">
                Faça seu pedido <br className="hidden md:block" /> 
                <span className="text-gold italic">agora mesmo</span>
              </h3>
              
              <p className="text-white/80 text-lg md:text-xl font-medium mb-8 max-w-xl">
                O melhor da nossa gastronomia entregue com carinho na porta da sua casa.
              </p>
              
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <div className="flex items-center gap-2 bg-black/30 px-5 py-2.5 rounded-xl border border-white/10 backdrop-blur-sm">
                  <Clock className="w-5 h-5 text-gold" />
                  <div className="flex flex-col items-start">
                    <span className="text-[10px] uppercase tracking-widest text-gold font-bold">Pizzas: Sex & Sáb</span>
                    <span className="text-xs text-white/90 font-medium">A partir das 19:00</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center gap-6">
              <motion.a
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                href="https://meu-cardapio.pedidos10.com.br/conterato"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center gap-4 bg-gold text-wine px-12 py-6 font-bold rounded-2xl shadow-[0_20px_40px_rgba(212,175,55,0.2)] hover:bg-gold-light transition-all text-xl uppercase tracking-wider"
              >
                <ShoppingCart className="w-7 h-7 group-hover:rotate-[-12deg] transition-transform" />
                Pedir Online
              </motion.a>
              <p className="text-white/40 text-[10px] uppercase tracking-[0.3em]">Ambiente 100% Seguro</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
