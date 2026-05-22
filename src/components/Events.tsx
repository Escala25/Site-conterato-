import { motion } from 'motion/react';
import { Send, Users, ShieldCheck, Thermometer } from 'lucide-react';
import { useState, FormEvent } from 'react';

export default function Events() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className="py-24 bg-bg text-text relative overflow-hidden" id="eventos">
      <div className="container px-6 mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
          >
            <span className="text-gold font-medium tracking-[0.3em] uppercase text-xs mb-4 block underline decoration-gold underline-offset-8">Eventos Sociais e Corporativos</span>
            <h2 className="text-4xl md:text-6xl font-serif mb-8 text-balance text-text leading-tight mt-6">Comemore com quem <span className="italic text-gold">você ama</span></h2>
            
            <div className="space-y-10">
              <div className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-gold/10 text-gold flex items-center justify-center rounded-sm border border-gold/10">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1 text-text">Capacidade p/ 90 Pessoas</h4>
                  <p className="text-sm opacity-60 text-text/70">Ideal para casamentos íntimos, aniversários e confraternizações.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-gold/10 text-gold flex items-center justify-center rounded-sm border border-gold/10">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1 text-text">Ambiente Personalizado</h4>
                  <p className="text-sm opacity-60 text-text/70">Você decora do seu jeito, nós cuidamos da gastronomia e serviço.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-12 h-12 bg-gold/10 text-gold flex items-center justify-center rounded-sm border border-gold/10">
                  <Thermometer className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1 text-text">Espaço Climatizado</h4>
                  <p className="text-sm opacity-60 text-text/70">Conforto térmico garantido para seus convidados em qualquer estação.</p>
                </div>
              </div>
            </div>

            <div className="mt-12 p-8 border border-gold/10 bg-card rounded-sm shadow-sm">
              <p className="text-text/60 text-sm italic">
                "Realizei meu aniversário de 50 anos no Conterato e foi impecável. A comida servida quente e o atendimento dos garçons superou expectativas."
              </p>
              <span className="block mt-4 text-xs font-bold tracking-widest text-gold uppercase">— Maria Eduarda, Xanxerê</span>
            </div>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, x: 30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="bg-wine p-8 md:p-12 rounded-sm shadow-2xl relative text-white"
          >
            <h3 className="text-2xl font-serif text-gold mb-6">Solicitar Orçamento</h3>
            
            {sent ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-16 h-16 bg-white/10 text-gold rounded-full flex items-center justify-center mx-auto mb-6">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-serif mb-2">Solicitação Enviada!</h4>
                <p className="text-sm opacity-60">Nossa equipe entrará em contato em breve pelo WhatsApp ou E-mail.</p>
                <button 
                  onClick={() => setSent(false)}
                  className="mt-8 text-gold text-xs font-bold uppercase tracking-widest underline underline-offset-4"
                >
                  Enviar Novo Pedido
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold tracking-widest opacity-50">Nome Completo</label>
                    <input required className="w-full bg-white/5 border border-white/10 p-3 rounded-xs outline-none focus:border-gold transition-colors text-sm" placeholder="Seu nome" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold tracking-widest opacity-50">WhatsApp</label>
                    <input required className="w-full bg-white/5 border border-white/10 p-3 rounded-xs outline-none focus:border-gold transition-colors text-sm" placeholder="(49) 90000-0000" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold tracking-widest opacity-50">E-mail</label>
                  <input required type="email" className="w-full bg-white/5 border border-white/10 p-3 rounded-xs outline-none focus:border-gold transition-colors text-sm" placeholder="exemplo@email.com" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold tracking-widest opacity-50">Tipo de Evento</label>
                    <select className="w-full bg-white/5 border border-white/10 p-3 rounded-xs outline-none focus:border-gold transition-colors text-sm">
                      <option className="bg-wine">Aniversário</option>
                      <option className="bg-wine">Casamento</option>
                      <option className="bg-wine">Corporativo</option>
                      <option className="bg-wine">Outro</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold tracking-widest opacity-50">Data Prevista</label>
                    <input required type="date" className="w-full bg-white/5 border border-white/10 p-3 rounded-xs outline-none focus:border-gold transition-colors text-sm" />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold tracking-widest opacity-50">Nº de Convidados (Máx 90)</label>
                  <input required type="number" max="90" className="w-full bg-white/5 border border-white/10 p-3 rounded-xs outline-none focus:border-gold transition-colors text-sm" placeholder="Ex: 50" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold tracking-widest opacity-50">Mensagem Adicional</label>
                  <textarea rows={3} className="w-full bg-white/5 border border-white/10 p-3 rounded-xs outline-none focus:border-gold transition-colors text-sm resize-none" placeholder="Detalhes que gostaria de compartilhar..." />
                </div>
                <button type="submit" className="w-full bg-gold text-wine py-4 font-bold rounded-full flex items-center justify-center gap-2 hover:bg-gold-light transition-colors mt-6 shadow-xl">
                  <Send className="w-4 h-4" />
                  SOLICITAR ORÇAMENTO
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
    </section>
  );
}
