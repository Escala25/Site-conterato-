import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Users, Clock, MessageSquare, Send } from 'lucide-react';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    time: '',
    guests: '2',
    observation: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const message = `*Nova Reserva - Restaurante Família Conterato*%0A%0A` +
      `*Nome:* ${formData.name}%0A` +
      `*Data:* ${formData.date}%0A` +
      `*Horário:* ${formData.time}%0A` +
      `*Pessoas:* ${formData.guests}%0A` +
      `*Observação:* ${formData.observation || 'Nenhuma'}`;
    
    const whatsappUrl = `https://wa.me/5549996167398?text=${message}`;
    window.open(whatsappUrl, '_blank');
    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] bg-charcoal/95 backdrop-blur-xl flex items-center justify-center p-4 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full bg-wine rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-gold/20"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white hover:bg-gold hover:text-wine transition-all"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="p-8 md:p-10 border-b border-gold/10">
              <span className="text-gold text-[10px] tracking-[0.4em] uppercase mb-2 block font-bold">Solicitar Reserva</span>
              <h3 className="text-3xl font-serif text-white">Sua mesa <span className="italic text-gold">espera por você</span></h3>
            </div>

            <form onSubmit={handleSubmit} className="p-8 md:p-10 space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-gold font-bold mb-2">Nome Completo</label>
                  <input
                    required
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Como podemos lhe chamar?"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-gold outline-none transition-colors"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-gold font-bold mb-2">Data</label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold" />
                      <input
                        required
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white focus:border-gold outline-none transition-colors [color-scheme:dark]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-gold font-bold mb-2">Horário</label>
                    <div className="relative">
                      <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold" />
                      <input
                        required
                        type="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white focus:border-gold outline-none transition-colors [color-scheme:dark]"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-gold font-bold mb-2">Quantas Pessoas?</label>
                    <div className="relative">
                      <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold" />
                      <select
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white focus:border-gold outline-none transition-colors appearance-none"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, '9+'].map((num) => (
                          <option key={num} value={num} className="bg-wine text-white">{num} {num === 1 ? 'Pessoa' : 'Pessoas'}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-gold font-bold mb-2">Observações (Opcional)</label>
                  <div className="relative">
                    <MessageSquare className="absolute left-4 top-4 w-4 h-4 text-gold" />
                    <textarea
                      name="observation"
                      value={formData.observation}
                      onChange={handleChange}
                      placeholder="Alguma restrição ou pedido especial?"
                      rows={3}
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white focus:border-gold outline-none transition-colors resize-none"
                    />
                  </div>
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-gold text-wine py-4 rounded-xl font-bold flex items-center justify-center gap-3 shadow-xl shadow-gold/10 hover:bg-gold-light transition-all"
              >
                <Send className="w-5 h-5" />
                SOLICITAR VIA WHATSAPP
              </motion.button>
              
              <p className="text-[9px] text-center text-white/40 uppercase tracking-widest">
                Sua reserva será confirmada pela nossa equipe via WhatsApp
              </p>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
