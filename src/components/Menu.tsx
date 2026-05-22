import { motion } from 'motion/react';
import { Coffee, Sun, Soup } from 'lucide-react';

const MENU_ITEMS = [
  {
    title: "Almoço Executivo",
    time: "Segunda a Sexta • 11h às 13h30",
    price: "A partir de R$ 49,90",
    description: "Buffet livre com bebida inclusa (300ml) ou por quilo (R$ 89,90/kg).",
    tags: ["4 opções de carnes", "+10 pratos quentes", "Sobremesas cortesia"],
    icon: <Coffee className="w-6 h-6" />,
    color: "bg-wine"
  },
  {
    title: "Almoço de Domingo",
    time: "Domingos • 11h às 13h30",
    price: "A partir de R$ 79,90",
    description: "Cortesia: tira-gosto, caipirinha e cachaça artesanal. Churrasco completo.",
    tags: ["Alcatra & Costelão", "Salmão & Camarão", "Massas & Risotos"],
    icon: <Sun className="w-6 h-6" />,
    color: "bg-gold"
  },
  {
    title: "Festival das Sopas",
    time: "Sextas • A partir das 19h",
    price: "Buffet Livre",
    description: "Opções deliciosas no buffet livre para aquecer suas noites de sexta.",
    tags: ["Variedade de Sopas", "Acompanhamentos", "Sextas de Inverno"],
    icon: <Soup className="w-6 h-6" />,
    color: "bg-wine-dark"
  }
];

export default function Menu() {
  return (
    <section className="py-24 bg-bg text-text" id="cardapio">
      <div className="container px-6 mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold font-medium tracking-[0.3em] uppercase text-xs mb-4 block underline decoration-gold underline-offset-8">Nossos Serviços</span>
          <h2 className="text-4xl md:text-5xl font-serif text-text mt-6">Uma experiência para <span className="italic">cada ocasião</span></h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {MENU_ITEMS.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative flex flex-col h-full bg-card border border-gold/10 rounded-sm overflow-hidden shadow-sm hover:shadow-2xl transition-all"
            >
              <div className={`h-2 ${item.color}`} />
              <div className="p-8 flex flex-col flex-grow">
                <div className="mb-6 inline-flex items-center justify-center w-12 h-12 rounded-full bg-gold/10 text-gold">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-serif font-bold mb-2 text-text">{item.title}</h3>
                <p className="text-[10px] tracking-widest uppercase opacity-60 mb-4">{item.time}</p>
                <div className="text-gold font-bold mb-4">{item.price}</div>
                <p className="text-sm text-text/70 mb-8 flex-grow leading-relaxed">{item.description}</p>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag, i) => (
                    <span key={i} className="text-[9px] px-3 py-1 bg-bg/50 rounded-full border border-gold/20 font-bold uppercase tracking-wider text-text/80">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <a 
            href="/assets/menu.png" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-wine text-white px-12 py-5 rounded-full font-bold uppercase tracking-[0.2em] text-xs shadow-2xl hover:bg-wine-dark transition-all"
          >
            Visualizar Cardápio Completo
          </a>
        </motion.div>
      </div>
    </section>
  );
}
