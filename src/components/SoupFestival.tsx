import { motion } from 'motion/react';
import { Soup, Utensils, Heart, Shield, Sparkles } from 'lucide-react';

interface SoupFestivalProps {
  onOpenReservation: () => void;
}

const SOUP_FLAVORS = [
  { name: "Sopa de Capeletti", desc: "Clássico italiano com caldo leve e aromático, capeletti artesanal e frango desfiado." },
  { name: "Caldinho de Feijão", desc: "Super cremoso, enriquecido com bacon defumado crocante e tempero da casa." },
  { name: "Creme de Mandioca c/ Carne", desc: "Textura aveludada, carne desfiada cozida no vapor por horas e temperos frescos." },
  { name: "Caldo Verde Tradicional", desc: "Deliciosa receita portuguesa com batatas, couve em tiras finas e paio defumado." }
];

const SOUP_ACCOMPANIMENTS = [
  "Pães artesanais fatiados e torradinhas crocantes",
  "Queijo parmesão ralado na hora",
  "Cebolinha, salsinha e alho frito dourado",
  "Patê de alho e pastas especiais de bauru",
  "Temperos gourmet e azeites flavorizados de ervas"
];

export default function SoupFestival({ onOpenReservation }: SoupFestivalProps) {
  // We can create a list of small floating dots to simulate steam rising from the bowl card
  const steamParticles = Array.from({ length: 6 });

  return (
    <section className="py-24 bg-charcoal text-white relative overflow-hidden" id="sopas">
      {/* Decorative Warm Backglow */}
      <div className="absolute top-1/4 left-1/2 w-96 h-96 bg-gold/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-wine/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container px-6 mx-auto relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          
          {/* Text Content Block */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 bg-wine/30 text-gold px-4 py-1.5 rounded-full border border-gold/20 mb-6 uppercase tracking-[0.2em] text-[10px] font-bold">
              <Sparkles className="w-3.5 h-3.5 text-gold animate-pulse" />
              Sextas de Inverno • A partir das 19h
            </div>

            <h2 className="text-4xl md:text-6xl font-serif mb-6 leading-tight text-white">
              FESTIVAL DE <br />
              <span className="italic text-gold">Caldos & Sopas</span>
            </h2>

            <p className="text-white/80 leading-relaxed mb-8 text-lg font-medium">
              Chegou o Festival de Caldos e Sopas da Família Conterato 🤤 Aquele convite perfeito pra desacelerar, esquentar o corpo e aproveitar sabores incríveis! Todas as sextas venha viver essa experiência quentinha e acolhedora com a gente.
            </p>

            {/* Flavors Grid */}
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {SOUP_FLAVORS.map((flavor, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white/5 p-5 rounded-2xl border border-white/5 hover:border-gold/30 transition-all group"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-2 h-2 bg-gold rounded-full group-hover:scale-125 transition-transform" />
                    <h4 className="text-gold font-bold tracking-wide font-serif text-base">{flavor.name}</h4>
                  </div>
                  <p className="text-xs text-white/60 leading-relaxed">{flavor.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* Accompaniments Section */}
            <div className="border-t border-white/10 pt-8 mb-8">
              <h4 className="text-xs uppercase tracking-[0.25em] text-gold font-bold mb-4 flex items-center gap-2">
                <Utensils className="w-4 h-4 text-gold" />
                Acompanhamentos Especiais inclusos
              </h4>
              <ul className="grid sm:grid-cols-2 gap-y-2 gap-x-6 text-xs text-white/70">
                {SOUP_ACCOMPANIMENTS.map((acc, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-gold font-bold">✓</span>
                    {acc}
                  </li>
                ))}
              </ul>
            </div>

            {/* Interactive Call to Action */}
            <div className="flex flex-col sm:flex-row gap-6 items-center">
              <button
                onClick={onOpenReservation}
                className="w-full sm:w-auto px-10 py-5 bg-gold text-wine font-bold rounded-full hover:bg-gold-light transition-all shadow-[0_20px_40px_rgba(212,175,55,0.15)] hover:scale-105 active:scale-95 uppercase tracking-widest text-xs"
              >
                Reservar Mesa para Sexta
              </button>
              <div className="flex items-center gap-2 text-white/60 text-xs">
                <Shield className="w-4 h-4 text-gold" />
                <span>Buffet Livre à vontade por pessoa</span>
              </div>
            </div>
          </motion.div>

          {/* Visual Showcase Block */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative max-w-[450px] mx-auto lg:ml-auto lg:mr-0 w-full"
          >
            {/* Ambient Steam Effect */}
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex justify-between w-32 h-16 pointer-events-none overflow-hidden z-20 opacity-70">
              {steamParticles.map((_, i) => (
                <motion.div
                  key={i}
                  className="w-2.5 h-2.5 bg-white/30 rounded-full blur-[1px]"
                  initial={{ y: 50, opacity: 0, scale: 0.6 }}
                  animate={{ 
                    y: -40, 
                    opacity: [0, 0.8, 0.8, 0], 
                    scale: [0.6, 1.2, 0.8, 0.4],
                    x: Math.sin(i) * 15
                  }}
                  transition={{ 
                    duration: 3 + Math.random() * 2, 
                    repeat: Infinity, 
                    delay: i * 0.7,
                    ease: "easeOut"
                  }}
                />
              ))}
            </div>

            {/* Image Circle Showcase with modern shadow and warm border */}
            <div className="aspect-square rounded-3xl md:rounded-[40px] overflow-hidden border-8 border-white/5 bg-wine/20 shadow-[-20px_20px_50px_rgba(0,0,0,0.5)] relative group">
              <img 
                src="https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?auto=format&fit=crop&w=800&q=80" 
                alt="Nosso Festival de Caldos" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent transition-opacity duration-500" />
              
              {/* Overlay with details */}
              <div className="absolute inset-0 flex flex-col items-center justify-end text-center p-8">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="relative z-10 w-full"
                >
                  <span className="block text-gold text-[10px] md:text-xs tracking-[0.4em] uppercase mb-2 font-bold font-sans drop-shadow-xl">
                    Buffet Exclusivo
                  </span>
                  <div className="flex items-start justify-center drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]">
                    <span className="text-lg md:text-xl mt-1.5 md:mt-2 mr-1 text-white font-serif">R$</span>
                    <span className="text-5xl md:text-7xl font-serif text-white font-bold leading-none">49</span>
                    <span className="text-lg md:text-xl mt-1.5 text-gold font-serif">,90</span>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-gold/30 w-full max-w-[180px] mx-auto flex items-center justify-center gap-1.5">
                    <Heart className="w-3.5 h-3.5 text-gold fill-gold" />
                    <span className="block text-[9px] uppercase tracking-widest text-white/90 font-bold">
                      Muito quentinho!
                    </span>
                  </div>
                </motion.div>
              </div>
            </div>
            
            {/* Tag decorative element */}
            <div className="absolute -bottom-6 -right-6 bg-gold text-wine font-bold px-6 py-3 rounded-2xl shadow-2xl hidden md:flex items-center gap-2 transform rotate-3">
              <Soup className="w-5 h-5 text-wine animate-bounce" />
              <div className="flex flex-col text-left">
                <span className="text-[9px] uppercase tracking-widest leading-none font-sans opacity-80">Sextas</span>
                <span className="text-sm font-sans font-extrabold leading-none">A partir 19h</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
