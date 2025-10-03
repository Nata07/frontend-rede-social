# 🚀 Linx Social - Frontend

Frontend da aplicação de rede social desenvolvida com React + TypeScript + Vite para o teste técnico da Linx.

## 📋 Sobre o Projeto

Uma aplicação web moderna de rede social com design responsivo e tema escuro. Desenvolvida seguindo as melhores práticas de desenvolvimento frontend.

### ✨ Funcionalidades

- **Autenticação completa** - Login, cadastro e proteção de rotas
- **Feed de posts** - Criação e visualização de postagens em tempo real
- **Perfil de usuário** - Visualização e edição de dados pessoais
- **Design responsivo** - Mobile-first com breakpoints otimizados
- **Tratamento de erros** - Error boundaries e feedback visual
- **Loading states** - Estados de carregamento em todas as operações

## 🛠️ Tecnologias

- **React 18** - Biblioteca principal
- **TypeScript** - Tipagem estática
- **Vite** - Build tool e dev server
- **React Router DOM** - Navegação SPA
- **Axios** - Cliente HTTP
- **CSS personalizado** - Design system próprio
- **Context API** - Gerenciamento de estado

## 🚀 Como executar

### Pré-requisitos

- **Node.js** versão 18.x ou superior
- **npm** ou **yarn**
- **Backend** rodando na porta 3001

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar variáveis de ambiente

Copie o arquivo de exemplo e configure as variáveis:

```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas configurações:

```env
# API Configuration
VITE_API_URL=http://localhost:3001/api

# Environment
VITE_NODE_ENV=development
```

### 3. Executar em desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em: **http://localhost:5173**

### 4. Build para produção

```bash
npm run build
```

### 5. Preview do build

```bash
npm run preview
```

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── ui/             # Design system (Button, Input, etc)
│   └── layout/         # Componentes de layout
├── contexts/           # Context API (AuthContext)
├── pages/              # Páginas da aplicação
│   ├── auth/          # Login e Cadastro
│   ├── feed/          # Feed de posts
│   ├── profile/       # Perfil do usuário
│   └── home/          # Página inicial
├── services/          # Integração com API
├── styles/            # Variáveis CSS globais
├── types/             # Tipos TypeScript
├── utils/             # Utilitários
└── __tests__/         # Testes unitários
```

## 🎨 Design System

### Cores Principais
- **Primary**: `#7c3aed` (Roxo)
- **Background**: `#000000` (Preto)
- **Secondary**: `#16181c` (Cinza escuro)
- **Text**: `#e7e9ea` (Branco/Cinza claro)

### Breakpoints
- **Mobile**: `< 480px`
- **Tablet**: `481px - 768px`
- **Desktop**: `> 769px`

## 🧪 Testes

```bash
# Executar testes
npm run test

# Executar testes com interface
npm run test:ui

# Executar testes com coverage
npm run test:coverage
```

## 📦 Scripts Disponíveis

- `npm run dev` - Servidor de desenvolvimento
- `npm run build` - Build para produção
- `npm run preview` - Preview do build
- `npm run test` - Executar testes
- `npm run lint` - Executar ESLint
- `npm run lint:fix` - Corrigir problemas do ESLint

## 🔗 Integração com Backend

O frontend se comunica com o backend através de:

- **Base URL**: Configurável via `VITE_API_URL` (padrão: `http://localhost:3001/api`)
- **Autenticação**: JWT Bearer Token
- **Interceptors**: Adição automática de token e tratamento de erros 401

## 🌍 Variáveis de Ambiente

| Variável | Descrição | Padrão |
|----------|-----------|--------|
| `VITE_API_URL` | URL base da API backend | `http://localhost:3001/api` |
| `VITE_NODE_ENV` | Ambiente de execução | `development` |

### Configuração para diferentes ambientes:

**Desenvolvimento:**
```env
VITE_API_URL=http://localhost:3001/api
VITE_NODE_ENV=development
```

**Produção:**
```env
VITE_API_URL=https://sua-api.com/api
VITE_NODE_ENV=production
```

### Endpoints utilizados:
- `POST /auth/login` - Login
- `POST /auth/register` - Cadastro
- `GET /auth/me` - Verificar token
- `GET /posts` - Listar posts
- `POST /posts` - Criar post
- `GET /user/profile` - Obter perfil
- `PUT /user/profile` - Atualizar perfil

## 🚀 Deploy

### Netlify/Vercel
```bash
npm run build
```

### Configurações necessárias:
- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **Node version**: `18.x`
