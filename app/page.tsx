import Image from "next/image";

import { Utensils, CalendarDays } from "lucide-react";
import Link from "next/link";


export default function Home() {
  return (
   <section className="relative w-full h-[85vh] flex items-center overflow-hidden bg-slate-950">
      {/* Imagem de Fundo com Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/imghero.webp" // Coloque uma foto linda aqui em public/
          alt="Prato principal do restaurante"
          fill
          className="object-cover opacity-60"
          priority // Carrega primeiro que tudo
        />
        <div className="absolute inset-0 bg-linear-to-r from-slate-950/80 to-transparent" />
      </div>

      <div className="container relative z-10 px-6 mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div className="max-w-2xl space-y-8 text-white">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tighter">
              Sabor que <span className="text-orange-500 text-glow">conecta</span> corações.
            </h1>
            <p className="text-lg md:text-xl text-slate-300 font-light max-w-lg">
              Experiência gastronômica autêntica com ingredientes locais e um toque de modernidade. Aberto hoje até às 23h.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/reserva">
              <button className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-lg text-lg w-full sm:w-auto flex items-center justify-center gap-2 transition-colors">
                <CalendarDays className="h-5 w-5" /> Reservar Mesa
              </button>
            </Link>
            
            <Link href="/cardapio">
              <button className="border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white px-8 py-4 rounded-lg text-lg w-full sm:w-auto flex items-center justify-center gap-2 transition-colors">
                <Utensils className="h-5 w-5" /> Ver Cardápio
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
