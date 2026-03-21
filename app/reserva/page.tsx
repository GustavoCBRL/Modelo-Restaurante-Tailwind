'use client';

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Clock } from "lucide-react";
import { reservationSchema } from "@/lib/schemas";
import { z } from "zod";
import { motion } from "framer-motion"

type ReservationForm = z.infer<typeof reservationSchema>;

const section1Variants = {
  hidden:{
    opacity:0, 
    y:50
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3
    }
  }
}
const section2Variants = {
  hidden:{
    opacity:0, 
    y:80
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1
    }
  }
}

export default function BookingForm() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ReservationForm>({
    resolver: zodResolver(reservationSchema)
  });

  const onSubmit = async (data: ReservationForm) => {
    // Aqui você integraria com sua API ou enviaria via WhatsApp
    console.log("Reserva enviada:", data);
    await new Promise(resolve => setTimeout(resolve, 2000)); // Simulação
    alert("Reserva solicitada com sucesso!");
    
    const mensagem = `Olá! Gostaria de fazer uma reserva.

 Dados da Reserva:
• Responsável: ${data.name}
• Número de pessoas: ${data.guests}
• Data: ${data.date}
• Email: ${data.email}
• Telefone: ${data.phone}
• Ocasião: ${data.occasion || 'Não informado'}`;

    const url = `https://wa.me/5561982990749?text=${encodeURIComponent(mensagem)}`;
    window.open(url, "_blank");
  };


  return (
    <motion.div 
           id="inicio"
           initial="hidden"
           whileInView="visible"
           animate="active"
           viewport={{once: true, amount: 0.3}}
           variants={section1Variants}
           >
      <section className="py-20 bg-slate-50 dark:bg-slate-900">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold">Reserve sua Mesa</h2>
            <p className="text-slate-500 mt-2">Garanta seu lugar para uma noite inesquecível.</p>
          </div>
           <motion.div 
           id="inicio"
           initial="hidden"
           whileInView="visible"
           animate="active"
           viewport={{once: true, amount: 0.3}}
           variants={section2Variants}
           >

            <div className="bg-white dark:bg-slate-800 shadow-2xl rounded-lg border-0">
              <div className="p-8">
                <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Nome Completo</label>
                    <input
                      {...register("name")}
                      placeholder="Ex: Gustavo Cabral"
                      className={`w-full px-4 py-3 rounded-lg border-2 transition-colors ${
                        errors.name 
                          ? 'border-red-500 bg-red-50' 
                          : 'border-gray-300 focus:border-orange-500 focus:outline-none'
                      }`}
                      type="text"
                    />
                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">E-mail</label>
                    <input
                      {...register("email")}
                      placeholder="seu@email.com"
                      className={`w-full px-4 py-3 rounded-lg border-2 transition-colors ${
                        errors.email 
                          ? 'border-red-500 bg-red-50' 
                          : 'border-gray-300 focus:border-orange-500 focus:outline-none'
                      }`}
                      type="email"
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Telefone/WhatsApp</label>
                    <input
                      {...register("phone")}
                      placeholder="(61) 99999-9999"
                      className={`w-full px-4 py-3 rounded-lg border-2 transition-colors ${
                        errors.phone 
                          ? 'border-red-500 bg-red-50' 
                          : 'border-gray-300 focus:border-orange-500 focus:outline-none'
                      }`}
                      type="tel"
                    />
                    {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
                  </div>

                  <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Data</label>
                      <input
                        {...register("date")}
                        type="date"
                        className={`w-full px-4 py-3 rounded-lg border-2 transition-colors ${
                          errors.date 
                            ? 'border-red-500 bg-red-50' 
                            : 'border-gray-300 focus:border-orange-500 focus:outline-none'
                        }`}
                      />
                      {errors.date && <p className="text-red-500 text-sm mt-1">{errors.date.message}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Pessoas</label>
                      <select 
                        {...register("guests")}
                        className={`w-full px-4 py-3 rounded-lg border-2 transition-colors ${
                          errors.guests 
                            ? 'border-red-500 bg-red-50' 
                            : 'border-gray-300 focus:border-orange-500 focus:outline-none'
                        }`}
                      >
                        <option value="">Selecione</option>
                        <option value="1">1 Pessoa</option>
                        <option value="2">2 Pessoas</option>
                        <option value="4">4 Pessoas</option>
                        <option value="6">6+ Pessoas</option>
                      </select>
                      {errors.guests && <p className="text-red-500 text-sm mt-1">{errors.guests.message}</p>}
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Observações ou Ocasião Especial</label>
                    <textarea
                      {...register("occasion")}
                      placeholder="Ex: Aniversário, alergias alimentares..."
                      rows={3}
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-orange-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="md:col-span-2 font-bold h-14 rounded-lg shadow-lg transition-all disabled:opacity-70 bg-orange-600 hover:bg-orange-700 text-white flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Clock className="animate-spin" size={20}/>
                        Processando...
                      </>
                    ) : (
                      "Confirmar Solicitação de Reserva"
                    )}
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}