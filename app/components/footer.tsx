import { Instagram, Facebook, MapPin, Phone, Mail, Send } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-slate-950 text-slate-200 pt-16 pb-8 border-t border-slate-900">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Coluna 1: Marca e Bio */}
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-white">Restaurante Mais</h3>
          <p className="text-sm text-slate-400 leading-relaxed">
            Desde 2018 trazendo o melhor da culinária contemporânea para o coração de Brasília. Ingredientes frescos, alma brasileira.
          </p>
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-lg bg-slate-900 hover:bg-orange-600 transition-colors flex items-center justify-center text-orange-500 hover:text-white">
              <Instagram size={18} />
            </button>
            <button className="w-10 h-10 rounded-lg bg-slate-900 hover:bg-orange-600 transition-colors flex items-center justify-center text-orange-500 hover:text-white">
              <Facebook size={18} />
            </button>
          </div>
        </div>

        {/* Coluna 2: Links Rápidos */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-white">Navegação</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><Link href="/cardapio" className="hover:text-orange-500 transition">Nosso Cardápio</Link></li>
            <li><Link href="/reservas" className="hover:text-orange-500 transition">Reservar Mesa</Link></li>
            <li><Link href="/eventos" className="hover:text-orange-500 transition">Eventos Privados</Link></li>
            <li><Link href="/carreiras" className="hover:text-orange-500 transition">Trabalhe Conosco</Link></li>
          </ul>
        </div>

        {/* Coluna 3: Contato */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-white">Contato</h4>
          <ul className="space-y-3 text-sm text-slate-400">
            <li className="flex items-center gap-2"><MapPin size={16} className="text-orange-500" /> Setor de Clubes Norte, Brasília</li>
            <li className="flex items-center gap-2"><Phone size={16} className="text-orange-500" /> (61) 99999-9999</li>
            <li className="flex items-center gap-2"><Mail size={16} className="text-orange-500" /> contato@saborearte.com.br</li>
          </ul>
        </div>

        {/* Coluna 4: Newsletter */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-white">Novidades</h4>
          <p className="text-sm text-slate-400">Receba ofertas exclusivas e o menu da semana.</p>
          <div className="flex flex-col gap-2">
            <input 
              type="email" 
              placeholder="Seu e-mail" 
              className="px-4 py-3 rounded-lg border-2 border-slate-700 bg-transparent text-white placeholder-slate-400 focus:border-orange-500 focus:outline-none"
            />
            <button className="bg-orange-600 hover:bg-orange-700 text-slate-950 font-bold py-3 px-4 rounded-lg shadow-lg transition-colors flex items-center justify-center gap-2">
              Inscrever
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-900 my-12"></div>

      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 gap-4">
        <p>© 2026 Restaurante Mais. Todos os direitos reservados.</p>
        <div className="flex gap-6">
          <Link href="/privacidade" className="hover:underline">Privacidade</Link>
          <Link href="/termos" className="hover:underline">Termos de Uso</Link>
        </div>
      </div>
    </footer>
  );
}