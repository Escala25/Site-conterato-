import { motion, useScroll, useTransform } from 'motion/react';
import { useState, useEffect } from 'react';
import { Menu as MenuIcon, X, UtensilsCrossed } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

interface NavbarProps {
  onOpenReservation: () => void;
}

export default function Navbar({ onOpenReservation }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  const navLinks = [
    { title: "Início", href: "#hero" },
    { title: "Espaço", href: "#espaco" },
    { title: "Localização", href: "#localizacao" },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
        isScrolled ? "py-3 bg-card border-b border-gold/30 shadow-xl" : "py-6 bg-transparent"
      }`}
    >
      <div className="container px-8 mx-auto flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-3 md:gap-4 group">
          <motion.div 
            whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
            className={`w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center p-1 transition-all duration-700 overflow-hidden shadow-2xl border ${isScrolled ? 'bg-white border-gold/20' : 'bg-white border-white/20'}`}
          >
            <img 
              src="/assets/logo.jpg" 
              alt="Família Conterato" 
              className="w-full h-full object-contain"
            />
          </motion.div>
          <div className="flex flex-col">
            <span className={`text-[8px] md:text-[10px] uppercase tracking-[0.3em] font-bold mb-0.5 transition-colors ${isScrolled ? 'text-text/60' : 'text-white/60'}`}>
              Restaurante
            </span>
            <span className={`text-lg md:text-2xl font-bold tracking-tighter uppercase leading-none transition-colors ${isScrolled ? 'text-text' : 'text-white'}`}>
              Família <span className="text-gold">Conterato</span>
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.title} 
              href={link.href}
              className={`text-xs font-semibold uppercase tracking-widest transition-colors relative group ${isScrolled ? 'text-text/70 hover:text-gold' : 'text-white/80 hover:text-gold'}`}
            >
              {link.title}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <div className="flex items-center gap-4 border-l border-gold/30 pl-10">
            <ThemeToggle />
            <button 
              onClick={onOpenReservation}
              className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all cursor-pointer ${isScrolled ? 'bg-wine text-white hover:bg-wine-dark' : 'bg-gold text-wine hover:bg-gold-light'}`}
            >
              Reservar Mesa
            </button>
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="lg:hidden flex items-center gap-4">
          <ThemeToggle />
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className={`w-10 h-10 flex items-center justify-center ${isScrolled ? 'text-text' : 'text-white'}`}
          >
            {isOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={isOpen ? { x: 0 } : { x: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed inset-0 z-50 bg-charcoal flex flex-col items-center justify-center lg:hidden"
      >
        <button 
          onClick={() => setIsOpen(false)}
          className="absolute top-8 right-8 text-white"
        >
          <X className="w-8 h-8" />
        </button>

        <div className="flex flex-col items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.title}
              href={link.href}
              initial={{ opacity: 0, y: 20 }}
              animate={isOpen ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              onClick={() => setIsOpen(false)}
              className="text-3xl font-serif text-white hover:text-gold transition-colors"
            >
              {link.title}
            </motion.a>
          ))}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={isOpen ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: navLinks.length * 0.1 }}
            onClick={() => {
              setIsOpen(false);
              onOpenReservation();
            }}
            className="mt-8 px-10 py-4 bg-gold text-charcoal font-bold rounded-sm tracking-widest text-sm uppercase"
          >
            Reservar Agora
          </motion.button>
        </div>
      </motion.div>
    </nav>
  );
}
