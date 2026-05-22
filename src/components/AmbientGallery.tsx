import { motion } from 'motion/react';

const AMBIENT_IMAGES = [
  {
    url: '/assets/photo_1.jpg',
    title: 'Salão Acolhedor'
  },
  {
    url: '/assets/interior restaurante.jpeg',
    title: 'Interior do Restaurante'
  },
  {
    url: '/assets/photo_3.jpg',
    title: 'Detalhes do Salão'
  },
  {
    url: '/assets/photo_4.jpg',
    title: 'Ambiente Familiar'
  },
  {
    url: '/assets/photo_5.jpg',
    title: 'Nossa Casa'
  },
  {
    url: '/assets/photo_6.jpg',
    title: 'Buffet de Qualidade'
  },
  {
    url: '/assets/photo_7.jpg',
    title: 'Canto Conterato'
  },
  {
    url: '/assets/photo_8.jpg',
    title: 'Experiência Única'
  }
];

export default function AmbientGallery() {
  return (
    <section className="py-24 bg-card text-text border-t border-gold/10" id="espaco">
      <div className="container px-6 mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold font-medium tracking-[0.3em] uppercase text-xs mb-4 block underline decoration-gold underline-offset-8">Nosso Espaço</span>
          <h2 className="text-4xl md:text-5xl font-serif text-text mt-6">Um ambiente feito para <span className="italic">você</span></h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {AMBIENT_IMAGES.map((img, index) => (
            <motion.div
              key={img.url}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative aspect-square overflow-hidden rounded-sm bg-charcoal shadow-lg"
            >
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-1"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
