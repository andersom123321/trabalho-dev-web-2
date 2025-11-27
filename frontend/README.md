# Blog Acadêmico - Frontend

## Descrição

Interface web moderna e responsiva desenvolvida com Next.js 15 para o sistema de blog acadêmico. A aplicação oferece uma experiência completa de gerenciamento de conteúdo, permitindo que usuários criem, editem e visualizem posts acadêmicos, além de gerenciar seus perfis pessoais e interagir com o conteúdo através de um sistema de curtidas.

O frontend utiliza o App Router do Next.js 15, proporcionando navegação rápida e eficiente, com renderização do lado do servidor quando apropriado. A aplicação implementa autenticação baseada em contexto React, protegendo rotas privadas e gerenciando o estado de sessão do usuário de forma centralizada. O design é totalmente responsivo, utilizando Tailwind CSS para uma experiência consistente em dispositivos móveis, tablets e desktops.

## Tecnologias

- **Next.js 15** - Framework React com App Router, Server Components e otimizações de performance
- **React 18** - Biblioteca JavaScript para construção de interfaces de usuário
- **TypeScript** - Superset JavaScript com tipagem estática para maior segurança de tipos
- **Tailwind CSS** - Framework CSS utility-first para estilização rápida e consistente
- **React Toastify** - Biblioteca para exibição de notificações toast elegantes
- **ESLint** - Ferramenta de linting para manter qualidade e consistência do código

## Estrutura do Projeto

```
frontend/
├── src/
│   ├── app/                    # App Router do Next.js
│   │   ├── page.tsx           # Página inicial (home)
│   │   ├── layout.tsx         # Layout principal da aplicação
│   │   ├── globals.css        # Estilos globais e configurações Tailwind
│   │   ├── login/             # Página de autenticação
│   │   │   └── page.tsx
│   │   ├── register/          # Página de cadastro de novos usuários
│   │   │   └── page.tsx
│   │   ├── posts/             # Módulo de posts
│   │   │   ├── page.tsx       # Listagem de todos os posts
│   │   │   └── [id]/         # Página de detalhes de um post específico
│   │   │       └── page.tsx
│   │   └── perfil/            # Área restrita do perfil do usuário
│   │       ├── criar-post/    # Formulário de criação de novo post
│   │       │   └── page.tsx
│   │       ├── listar-posts/  # Listagem e gerenciamento dos posts do usuário
│   │       │   └── page.tsx
│   │       ├── editar/        # Edição de dados do perfil
│   │       │   └── page.tsx
│   │       └── editar-post/   # Edição de posts existentes
│   │           └── [id]/
│   │               └── page.tsx
│   ├── components/            # Componentes reutilizáveis
│   │   ├── Header.tsx         # Cabeçalho com navegação e informações do usuário
│   │   └── ProtectedRoute.tsx # Componente para proteção de rotas privadas
│   ├── contexts/             # Contextos React para gerenciamento de estado global
│   │   └── AuthContext.tsx    # Contexto de autenticação e sessão do usuário
│   └── utils/                # Funções utilitárias
│       └── avatar.ts         # Funções auxiliares para manipulação de avatares
├── tailwind.config.ts        # Configuração personalizada do Tailwind CSS
├── tsconfig.json             # Configuração do TypeScript
└── package.json
```

## Funcionalidades

### Autenticação e Sessão
- **Login**: Autenticação de usuários existentes com validação de credenciais
- **Registro**: Cadastro de novos usuários com validação de dados
- **Gerenciamento de Sessão**: Context API para gerenciar estado de autenticação globalmente
- **Proteção de Rotas**: Componente ProtectedRoute que redireciona usuários não autenticados
- **Persistência**: Manutenção da sessão do usuário durante a navegação

### Gerenciamento de Posts
- **Listagem**: Visualização de todos os posts do sistema com informações de autor e curtidas
- **Detalhes**: Página dedicada para visualização completa de um post individual
- **Criação**: Formulário completo para criação de novos posts com título e corpo
- **Edição**: Edição de posts próprios com pré-preenchimento dos dados existentes
- **Exclusão**: Remoção de posts com confirmação
- **Busca**: Funcionalidade de busca de posts por título
- **Curtidas**: Sistema de like/unlike com feedback visual imediato

### Perfil do Usuário
- **Visualização**: Exibição completa do perfil com avatar, biografia e informações pessoais
- **Edição**: Atualização de dados pessoais (nome, sobrenome, email, biografia)
- **Avatar**: Upload e atualização de foto de perfil em formato base64
- **Meus Posts**: Listagem e gerenciamento de todos os posts criados pelo usuário
- **Estatísticas**: Visualização de informações relacionadas ao perfil

### Interface e Experiência do Usuário
- **Design Responsivo**: Layout adaptável para diferentes tamanhos de tela
- **Notificações**: Sistema de toast notifications para feedback de ações (sucesso, erro, avisos)
- **Loading States**: Indicadores de carregamento durante requisições assíncronas
- **Tratamento de Erros**: Mensagens de erro amigáveis e tratamento de exceções
- **Navegação Intuitiva**: Menu de navegação claro e acessível
- **Feedback Visual**: Animações e transições suaves para melhor UX

## Instalação

1. Instale as dependências do projeto:
```bash
npm install
```

2. Certifique-se de que o backend está rodando na porta 3000. Se necessário, atualize as URLs da API nos arquivos de serviço (padrão: `http://localhost:3000`).

## Execução

### Modo Desenvolvimento
```bash
npm run dev
```
Inicia o servidor de desenvolvimento na porta **3001** com hot-reload ativado. A aplicação estará disponível em `http://localhost:3001`.

### Build para Produção
```bash
npm run build
npm start
```
Gera uma versão otimizada da aplicação e inicia o servidor de produção na porta **3001**.

### Linting
```bash
npm run lint
```
Executa o ESLint para verificar a qualidade e consistência do código.

## Integração com Backend

O frontend consome a API REST do backend que deve estar rodando na porta **3000**. As principais integrações incluem:

- **Autenticação**: Validação de credenciais e gerenciamento de sessão
- **CRUD de Posts**: Todas as operações de criação, leitura, atualização e exclusão
- **Gerenciamento de Perfil**: Atualização de dados do usuário e upload de avatar
- **Sistema de Curtidas**: Adição e remoção de curtidas em posts
- **Busca**: Consulta de posts por título

## Páginas e Rotas

- **/** - Página inicial com opções de login e registro para usuários não autenticados
- **/login** - Página de autenticação de usuários existentes
- **/register** - Página de cadastro de novos usuários
- **/posts** - Listagem de todos os posts do sistema (requer autenticação)
- **/posts/[id]** - Visualização detalhada de um post específico (requer autenticação)
- **/perfil/criar-post** - Formulário para criação de novo post (requer autenticação)
- **/perfil/listar-posts** - Gerenciamento de posts do usuário logado (requer autenticação)
- **/perfil/editar** - Edição de dados do perfil (requer autenticação)
- **/perfil/editar-post/[id]** - Edição de um post específico (requer autenticação)

## Estilização

O projeto utiliza Tailwind CSS para estilização, proporcionando:

- **Design System Consistente**: Paleta de cores e espaçamentos padronizados
- **Responsividade Mobile-First**: Abordagem que prioriza dispositivos móveis
- **Customização**: Configurações personalizadas através de `tailwind.config.ts`
- **Performance**: CSS otimizado e purgado automaticamente
- **Produtividade**: Classes utilitárias para desenvolvimento rápido

**Nota Importante**: O backend deve estar rodando na porta 3000 para que o frontend funcione corretamente.
