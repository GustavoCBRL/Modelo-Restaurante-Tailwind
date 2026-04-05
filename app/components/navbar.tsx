
'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Menu, X, Phone, Clock } from 'lucide-react';

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  
  const isActive = (path: string) => {

    if (path === '/') {
      return pathname === '/';
    }
    
    return pathname.startsWith(path);
  }; 

  return (
    <header className=" bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <Link href="/">
              <h1 className="text-2xl text-orange-500">Restaurante Mais</h1>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className={`transition-colors ${
                isActive('/') ? 'text-orange-500' : 'text-gray-700 hover:text-orange-500'
              }`}
            >
              Início
            </Link>
            <Link
              href="/cardapio"
              className={`transition-colors ${
                isActive('/cardapio') ? 'text-orange-500' : 'text-gray-700 hover:text-orange-500'
              }`}
            >
              Cardápio
            </Link>

            <Link
              href="/reserva"
              className={`transition-colors ${
                isActive('/reserva') ? 'text-gray-800' : 'text-gray-800 hover:text-white'
              }`}
            >
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg transition-colors">
                Reservas
              </button>
            </Link>
            <Link
              href="/login"
              className={`transition-colors ${
                isActive('/reserva') ? 'text-gray-800' : 'text-gray-800 hover:text-white'
              }`}
            >
              <button className="bg-slate-800 hover:bg-slate-600 text-white px-6 py-2 rounded-lg transition-colors">
                Login
              </button>
            </Link>
            
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t">
            <div className="flex flex-col gap-4">
              <Link
                href="/"
                onClick={() => setIsMenuOpen(false)}
                className={`text-left transition-colors ${
                  isActive('/') ? 'text-orange-500' : 'text-gray-700 hover:text-orange-500'
                }`}
              >
                Início
              </Link>
              <Link
                href="/cardapio"
                onClick={() => setIsMenuOpen(false)}
                className={`text-left transition-colors ${
                  isActive('/cardapio') ? 'text-orange-500' : 'text-gray-700 hover:text-orange-500'
                }`}
              >
                Cardápio
              </Link>
              <Link
                href="/reserva"
                onClick={() => setIsMenuOpen(false)}
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg transition-colors"
              >
                <button  className="bg-orange-500 hover:bg-orange-600 rounded px-8 w-full">
                  Reservas
                </button>
              </Link>
            </div>
          </nav>
        )}
      </div>

      {/* Top Bar with contact info */}
      <div className="hidden lg:block bg-orange-500 text-white">
        <div className="container mx-auto px-4 py-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Phone size={14} />
                <span>(11) 1234-5678</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={14} />
                <span>Seg - Dom: 12h - 23h</span>
              </div>
            </div>
            <div>
              <span>Exemplo Endereço</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}