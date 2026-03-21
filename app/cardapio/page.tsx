'use client';

import { useState, useEffect } from "react";
import Image from 'next/image';
import { motion } from "framer-motion"

type ItemCardapio = {
    id: number;
    nome: string;
    descricao: string;
    preco: string;
    imagem: string;
    categoria: number;
    categoria_nome: string;
};

const section1Variants = {
  hidden:{
    opacity:0, 
    y:50
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6
    }
  }
};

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
};


export default function MenuGrid() {
    const [items, setItems] = useState<ItemCardapio[]>([]);
    const [activeTab, setActiveTab] = useState<string>('todos');
    const [carregando, setCarregando] = useState(true);

    useEffect(() => {
        fetch('https://cardapioapi-production-1b26.up.railway.app/api/items/')
            .then(res => res.json())
            .then(data => {
                setCarregando(false);
                setItems(data);
            });
    }, []);

    // Obtém todas as categorias únicas
    const categorias = [...new Set(items.map(item => item.categoria_nome))];

    if (carregando){

        return(
            <motion.div 
                    id="inicio"
                    initial="hidden"
                    whileInView="visible"
                    animate="active"
                    viewport={{once: true, amount: 0.3}}
                    variants={section1Variants}
                   >
                <section className="py-20 bg-white dark:bg-slate-950">
                    <div className="container mx-auto px-6">
                        <div className="text-center mb-12">
                            <h2 className="text-4xl font-bold mb-4">Carregando o cardápio...</h2>
                        </div>
                    </div>
                </section>
            </motion.div>
        
        );
    }

    const getFilteredItems = () => {
        if (activeTab === 'todos') return items;
        return items.filter(item => item.categoria_nome === activeTab);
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
 

            <section className="py-20 bg-white dark:bg-slate-950">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold mb-4">Nosso Cardápio</h2>
                        <p className="text-slate-500">Explore sabores únicos preparados por nossos chefs.</p>
                    </div>

                    {/* Tabs Navigation */}
                    <div className="border-b border-gray-200 dark:border-gray-700 mb-8">
                        <nav className="flex overflow-x-auto scrollbar-hide gap-2 sm:gap-6 pb-1">
                            <button
                                onClick={() => setActiveTab('todos')}
                                className={`py-3 px-3 sm:px-1 border-b-2 font-semibold text-sm transition-colors whitespace-nowrap flex-shrink-0 ${
                                    activeTab === 'todos'
                                        ? 'border-orange-500 text-orange-500'
                                        : 'border-transparent text-gray-500 hover:text-orange-500 hover:border-orange-300'
                                }`}
                            >
                                Todos
                            </button>
                            {categorias.map((categoria) => (
                                <button
                                    key={categoria}
                                    onClick={() => setActiveTab(categoria)}
                                    className={`py-3 px-3 sm:px-1 border-b-2 font-semibold text-sm transition-colors whitespace-nowrap flex-shrink-0 ${
                                        activeTab === categoria
                                            ? 'border-orange-500 text-orange-500'
                                            : 'border-transparent text-gray-500 hover:text-orange-500 hover:border-orange-300'
                                    }`}
                                >
                                    {categoria}
                                </button>
                            ))}
                        </nav>
                    </div>
                        {/* Menu Items Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {getFilteredItems().map((item) => (
                                <MenuCard key={item.id} item={item} />
                            ))}
                        </div>
                </div>
            </section>
       </motion.div>                 
    );
}

function MenuCard({ item }: { item: ItemCardapio }) {
    return (
        <motion.div 
                    id="inicio"
                    initial="hidden"
                    whileInView="visible"
                    animate="active"
                    viewport={{once: true, amount: 0.3}}
                    variants={section2Variants}
                   >
            <div className="bg-slate-50 dark:bg-slate-900 rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 group p-4">
                <div className="pb-0 pt-2 px-2 flex flex-col">
                    <div className="flex justify-between items-start">
                        <h4 className="font-bold text-lg m-1">{item.nome}</h4>
                        <span className="text-orange-600 font-bold">R$ {item.preco}</span>
                    </div>
                    <div className="flex gap-2 mt-2">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                            {item.categoria_nome}
                        </span>
                    </div>
                </div>
                <div className="py-4">
                    <div className="relative overflow-hidden rounded-xl h-48 w-full">
                        <Image
                            alt={item.nome}
                            src={item.imagem}
                            fill
                            className="object-cover rounded-xl group-hover:scale-110 transition-transform duration-500"
                        />
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 mt-3 text-sm">
                        {item.descricao}
                    </p>
                </div>
            </div>
        </motion.div>
    );
}