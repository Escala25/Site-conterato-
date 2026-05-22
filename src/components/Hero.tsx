import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, X } from 'lucide-react';

interface HeroProps {
  onOpenReservation: () => void;
}

export default function Hero({ onOpenReservation }: HeroProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const particles = Array.from({ length: 15 });

  return (
    <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-wine" id="hero">
      {/* Background with Ambient Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-wine/20 to-charcoal" />
        <div className="absolute inset-0 bg-[url('/assets/americam barbecue.jpeg')] bg-cover bg-center opacity-40 mix-blend-overlay scale-110" />
        <div className="absolute inset-0 bg-noise" />
      </div>

      {/* Steam Animation */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-1/2 pointer-events-none z-10">
        {particles.map((_, i) => (
          <motion.div
            key={i}
            className="steam-particle"
            style={{
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 40 + 20}px`,
              height: `${Math.random() * 40 + 20}px`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${Math.random() * 2 + 2}s`,
            }}
          />
        ))}
      </div>

      {/* Hero Content */}
      <div className="container relative z-20 px-6 mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-6 inline-flex flex-col items-center"
        >
          <h2 className="text-gold font-sans tracking-[0.4em] uppercase text-xs md:text-sm mb-6 drop-shadow-md">
            Desde 1994 • Gastronomia de Família
          </h2>
          <h1 className="text-5xl md:text-8xl font-serif text-white mb-10 text-balance leading-[1.1] drop-shadow-2xl">
            Sabor que atravessa <br />
            <span className="italic text-gold">gerações.</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <button
            onClick={() => setIsMenuOpen(true)}
            className="group relative px-10 py-4 bg-gold text-wine font-bold rounded-full overflow-hidden transition-all hover:pr-14 shadow-2xl hover:shadow-gold/20"
          >
            <span className="relative z-10 flex items-center gap-2">
              Ver Menu
              <ChevronRight className="w-5 h-5 absolute -right-6 group-hover:right-0 transition-all opacity-0 group-hover:opacity-100" />
            </span>
          </button>
          <button
            onClick={onOpenReservation}
            className="px-10 py-4 bg-transparent border border-white/30 text-white font-bold rounded-full transition-all hover:bg-white/10 hover:border-gold backdrop-blur-sm cursor-pointer"
          >
            Reservar Mesa
          </button>
        </motion.div>
      </div>

      {/* Decorative Corner */}
      <div className="absolute top-0 right-0 w-32 h-32 md:w-64 md:h-64 pointer-events-none opacity-20">
        <div className="absolute top-10 right-10 w-full h-full border-t-2 border-r-2 border-gold" />
      </div>

      {/* Menu Modal */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-charcoal/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-10"
            onClick={() => setIsMenuOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-wine rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-gold/20"
            >
              <button
                onClick={() => setIsMenuOpen(false)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white hover:bg-gold hover:text-wine transition-all"
              >
                <X className="w-6 h-6" />
              </button>
              
              <div className="p-8 md:p-12 text-center border-b border-gold/10">
                <span className="text-gold text-xs tracking-[0.4em] uppercase mb-2 block font-bold">Nossas Delícias</span>
                <h3 className="text-3xl md:text-5xl font-serif text-white">Menu <span className="italic text-gold">Completo</span></h3>
              </div>

              <div className="overflow-auto max-h-[70vh] p-4 md:p-8 bg-charcoal/30">
                <img 
                  src="/assets/menu.png" 
                  alt="Nosso Menu" 
                  className="w-full h-auto rounded-xl shadow-2xl"
                />
              </div>

              <div className="p-6 bg-wine text-center">
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="px-8 py-3 bg-gold text-wine font-bold rounded-full hover:scale-105 transition-transform"
                >
                  Fechar Menu
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
