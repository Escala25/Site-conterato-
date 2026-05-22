import { useState, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

const IMAGES = [
  {
    url: '/assets/churrasco.jpeg',
    category: 'Gastronomia',
    title: 'Churrasco Especial'
  },
  {
    url: '/assets/xis polenta.jpeg',
    category: 'Gastronomia',
    title: 'Xis Polenta da Casa'
  },
  {
    url: '/assets/carne Brisket.jpeg',
    category: 'Gastronomia',
    title: 'American BBQ Brisket'
  },
  {
    url: '/assets/feijoada de sabado.jpeg',
    category: 'Gastronomia',
    title: 'Feijoada Completa'
  },
  {
    url: '/assets/americam barbecue.jpeg',
    category: 'Gastronomia',
    title: 'American BBQ Classics'
  },
  {
    url: '/assets/prato 2.jpeg',
    category: 'Gastronomia',
    title: 'Sabor e Tradição'
  },
  {
    url: '/assets/Matambre Bovino Recheado.jpeg',
    category: 'Gastronomia',
    title: 'Matambre Recheado'
  },
  {
    url: '/assets/pratos.jpeg',
    category: 'Gastronomia',
    title: 'Variedade Conterato'
  }
];

export default function Gallery() {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setSelectedImageIndex(index);
  };

  const closeLightbox = () => setSelectedImageIndex(null);

  const nextImage = (e: MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex + 1) % IMAGES.length);
    }
  };

  const prevImage = (e: MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex - 1 + IMAGES.length) % IMAGES.length);
    }
  };

  return (
    <section className="py-24 bg-bg text-text border-t border-gold/10" id="galeria">
      <div className="container px-6 mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold font-medium tracking-[0.3em] uppercase text-xs mb-4 block underline decoration-gold underline-offset-8">Visual</span>
          <h2 className="text-4xl md:text-5xl font-serif text-text mt-6">Nossa <span className="italic">gastronomia</span></h2>
        </div>

        {/* Image Grid */}
        <motion.div 
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {IMAGES.map((img, index) => (
              <motion.div
                key={img.url}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative aspect-[4/3] rounded-sm overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl"
                onClick={() => openLightbox(index)}
              >
                <img 
                  src={img.url} 
                  alt={img.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-wine/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center">
                  <Maximize2 className="w-8 h-8 text-gold mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300" />
                  <span className="text-gold text-[10px] tracking-widest uppercase mb-1">{img.category}</span>
                  <h4 className="text-white font-serif text-xl">{img.title}</h4>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImageIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/95 backdrop-blur-xl p-4 md:p-12"
            onClick={closeLightbox}
          >
            <button 
              className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors z-[110]"
              onClick={closeLightbox}
            >
              <X className="w-10 h-10" />
            </button>

            <button 
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors z-[110] bg-white/5 p-4 rounded-full"
              onClick={prevImage}
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <button 
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors z-[110] bg-white/5 p-4 rounded-full"
              onClick={nextImage}
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full h-full flex flex-col items-center justify-center pointer-events-none"
            >
              <img 
                src={IMAGES[selectedImageIndex].url} 
                alt={IMAGES[selectedImageIndex].title} 
                className="max-w-full max-h-[80vh] object-contain shadow-2xl rounded-sm pointer-events-auto"
                onClick={(e) => e.stopPropagation()}
              />
              <div className="mt-8 text-center pointer-events-auto">
                <span className="text-gold text-xs tracking-[0.3em] uppercase mb-2 block">{IMAGES[selectedImageIndex].category}</span>
                <h3 className="text-white text-3xl font-serif italic">{IMAGES[selectedImageIndex].title}</h3>
                <div className="mt-4 flex gap-2 justify-center">
                  {IMAGES.map((_, i) => (
                    <div 
                      key={i} 
                      className={`w-1.5 h-1.5 rounded-full transition-all ${i === selectedImageIndex ? 'bg-gold w-4' : 'bg-white/20'}`} 
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
