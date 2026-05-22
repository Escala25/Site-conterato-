import { motion } from 'motion/react';
import { UtensilsCrossed } from 'lucide-react';

export default function Preloader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -200 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-charcoal"
      id="preloader"
    >
      <div className="relative mb-8">
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 bg-gold/20 blur-3xl rounded-full"
        />
        <div className="relative flex items-center justify-center w-32 h-32 border-2 border-gold/30 rounded-full bg-white p-4 shadow-2xl">
          <img 
            src="/assets/logo.jpg" 
            alt="Logo" 
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-center"
      >
        <h2 className="text-xl font-serif text-gold tracking-[0.3em] uppercase mb-1">
          Família Conterato
        </h2>
        <p className="text-xs text-gold/60 tracking-widest uppercase">
          Tradição & Gastronomia
        </p>
      </motion.div>

      <div className="absolute bottom-12 w-64 h-[1px] bg-white/10 overflow-hidden">
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "0%" }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="w-full h-full bg-gold"
        />
      </div>
    </motion.div>
  );
}
