# 🍽️ Site Modelo para Restaurante

Um template moderno e totalmente responsivo para restaurantes, desenvolvido com Next.js 16 e Tailwind CSS v4. O projeto inclui uma landing page elegant, sistema de cardápio dinâmico e formulário de reservas integrado.

## ✨ Funcionalidades

- 🎨 **Design Moderno**: Interface elegante com gradientes e animações suaves
- 📱 **Totalmente Responsivo**: Otimizado para desktop, tablet e mobile
- 🌙 **Modo Escuro**: Suporte completo a dark mode
- 🍕 **Cardápio Dinâmico**: Integração com API externa para exibição de pratos
- 📝 **Sistema de Reservas**: Formulário com validação completa
- ⚡ **Performance Otimizada**: SSR e otimizações do Next.js 16
- 🔍 **SEO Friendly**: Meta tags e estrutura otimizada para buscadores

## 🛠️ Tecnologias Utilizadas

### Core
- **Next.js 16.1.7** - Framework React com SSR
- **React 19.2.3** - Biblioteca para interfaces
- **TypeScript** - Tipagem estática
- **Tailwind CSS v4** - Framework de estilos

### UI & Formulários
- **React Hook Form** - Gerenciamento de formulários
- **Zod** - Validação de schemas
- **Lucide React** - Ícones SVG
- **Framer Motion** - Animações
- **Radix UI** - Componentes acessíveis

### Utilitários
- **clsx** - Composição de classes CSS
- **date-fns** - Manipulação de datas
- **class-variance-authority** - Variações de componentes

## 🚀 Começando

### Pré-requisitos
- Node.js 18+ 
- npm, yarn, pnpm ou bun

### Instalação

1. Clone o repositório:
```bash
git clone [url-do-repositório]
cd modelo-site-rest-tailwind2.0
```

2. Instale as dependências:
```bash
npm install
# ou
yarn install
# ou
pnpm install
```

3. Inicie o servidor de desenvolvimento:
```bash
npm run dev
# ou
yarn dev
# ou
pnpm dev
```

4. Abra [http://localhost:3000](http://localhost:3000) no seu navegador

### Scripts Disponíveis

```bash
npm run dev          # Servidor de desenvolvimento
npm run dev:turbo    # Servidor com Turbopack (mais rápido)
npm run build        # Build de produção
npm run start        # Servidor de produção
npm run lint         # Verificação de código
```

## 📁 Estrutura do Projeto

```
├── app/
│   ├── globals.css          # Estilos globais
│   ├── layout.tsx           # Layout principal
│   ├── page.tsx             # Página inicial
│   ├── cardapio/            # Página do cardápio
│   │   └── page.tsx
│   ├── reserva/             # Página de reservas
│   │   └── page.tsx
│   └── components/          # Componentes globais
│       ├── navbar.tsx
│       └── footer.tsx
├── lib/
│   ├── schemas.ts           # Schemas de validação (Zod)
│   └── utils.ts             # Utilitários
├── public/                  # Arquivos estáticos
├── tailwind.config.ts       # Configuração do Tailwind
└── package.json
```

## 🎯 Páginas e Funcionamento

### 🏠 Página Inicial (`/`)
- Hero section com call-to-actions
- Design responsivo com imagem de fundo
- Links diretos para cardápio e reservas

### 🍽️ Cardápio (`/cardapio`)
- Integração com API externa para dados dos pratos
- Filtros por categoria
- Cards de produtos com imagens e preços
- Layout em grid responsivo

### 📅 Reservas (`/reserva`)
- Formulário com validação completa
- Campos para data, horário, número de pessoas
- Integração preparada para WhatsApp/API

## 🔧 Configurações

### Tailwind CSS
O projeto usa Tailwind CSS v4 com configurações customizadas:
- Modo escuro habilitado
- Fontes customizadas (Geist Sans/Mono)
- Cores personalizadas

### API do Cardápio
O cardápio se conecta com a API:
```
https://cardapioapi-production-1b26.up.railway.app/api/items/
```

Para trocar a API, edite o arquivo `app/cardapio/page.tsx`.

## 🎨 Personalização

### Cores e Tema
Edite `tailwind.config.ts` e `app/globals.css` para alterar:
- Paleta de cores
- Tipografia
- Espaçamentos
- Breakpoints

### Conteúdo
- **Textos**: Edite diretamente nos arquivos `.tsx`
- **Imagens**: Substitua os arquivos em `/public/`
- **Logo**: Componente em `app/components/navbar.tsx`

### Schemas de Validação
Formulários validados em `lib/schemas.ts`:
```typescript
export const reservationSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  // ...
});
```

## 🚀 Deploy

### Vercel (Recomendado)
```bash
npm run build
# Deploy automático via Git
```

### Outros Provedores
```bash
npm run build    # Gera pasta .next/
npm run start    # Servidor de produção
```

## 📱 Compatibilidade

- ✅ Todos os navegadores modernos
- ✅ Mobile (iOS/Android)
- ✅ Tablets e desktops
- ✅ Acessibilidade (WCAG)

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para detalhes.

## 🏆 Características Técnicas

- **SSR**: Renderização do lado servidor para SEO
- **Hydration Safe**: Sem mismatches servidor/cliente
- **Type Safe**: 100% TypeScript
- **Performance**: Otimizações de imagem e código
- **Modern Stack**: Últimas versões do React/Next.js

---

**Desenvolvido com ❤️ para a comunidade gastronômica**

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
