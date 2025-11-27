# Blog Acadêmico - Backend

## Descrição

API REST desenvolvida em Node.js para um sistema completo de blog acadêmico. Esta aplicação fornece endpoints robustos para gerenciamento de usuários, criação e edição de posts, além de um sistema de interação social através de curtidas. O backend utiliza Express.js como framework web e SQLite como banco de dados relacional, oferecendo uma solução leve e eficiente para o armazenamento de dados.

A arquitetura segue o padrão MVC (Model-View-Controller), separando responsabilidades entre controllers (lógica de negócio), models (acesso ao banco de dados) e routes (definição de endpoints). O sistema implementa segurança através de criptografia de senhas com bcrypt e suporta upload de imagens em formato base64 para avatares de usuários.

## Tecnologias

- **Node.js** - Runtime JavaScript para execução no servidor
- **Express.js** - Framework web minimalista e flexível
- **SQLite3** - Banco de dados relacional embutido
- **bcrypt** - Biblioteca para hash seguro de senhas
- **UUID** - Geração de identificadores únicos
- **dotenv** - Gerenciamento de variáveis de ambiente
- **Nodemon** - Ferramenta de desenvolvimento com hot-reload

## Estrutura do Projeto

```
backend/
├── src/
│   ├── server.js          # Ponto de entrada e inicialização do servidor
│   ├── app.js             # Configuração do Express e middlewares
│   ├── controllers/       # Lógica de negócio e validações
│   │   ├── userController.js  # Operações relacionadas a usuários
│   │   └── postController.js   # Operações relacionadas a posts
│   ├── models/            # Camada de acesso ao banco de dados
│   │   ├── db.js          # Conexão e configuração do SQLite
│   │   ├── userModel.js   # Queries de usuários
│   │   ├── postModel.js   # Queries de posts
│   │   └── likesModel.js  # Queries de curtidas
│   ├── routes/            # Definição de rotas da API
│   │   ├── userRoutes.js  # Rotas de usuários
│   │   └── postRoutes.js  # Rotas de posts
│   ├── services/          # Serviços auxiliares
│   │   ├── authService.js # Serviços de autenticação
│   │   └── fileService.js # Serviços de manipulação de arquivos
│   └── uploads/           # Diretório de armazenamento de imagens
├── database.sqlite        # Banco de dados SQLite
├── create_table.sql       # Script SQL de criação das tabelas
├── api.http              # Exemplos de requisições HTTP para testes
└── package.json
```

## Banco de Dados

O banco de dados SQLite possui três tabelas principais:

- **user**: Armazena informações dos usuários (id, nome, sobrenome, email, senha criptografada, biografia, avatar_url, data_registro)
- **post**: Armazena os posts do blog (id, título, corpo, data_criacao, user_id como chave estrangeira)
- **likes**: Tabela de relacionamento many-to-many entre usuários e posts, permitindo que um usuário curta múltiplos posts e um post receba curtidas de múltiplos usuários

## Instalação

1. Instale as dependências do projeto:

```bash
npm install
```

2. O banco de dados SQLite será criado automaticamente na primeira execução. O arquivo `create_table.sql` contém o script de criação das tabelas para referência.

## Execução

### Modo Desenvolvimento

```bash
npm run dev
```

Inicia o servidor na porta **3000** com hot-reload ativado (usando Nodemon), permitindo que alterações no código sejam refletidas automaticamente.

### Modo Produção

```bash
npm start
```

Inicia o servidor em modo produção na porta **3000**.

## Endpoints da API

### Usuários (`/api/users`)

- `POST /api/users/createUser` - Cria um novo usuário no sistema (com suporte a avatar em base64)
- `POST /api/users/updateUser` - Atualiza informações de um usuário existente
- `GET /api/users/getUserById?id=<id>` - Retorna dados de um usuário específico
- `POST /api/users/validateCredentials` - Valida email e senha para autenticação
- `GET /api/users` - Lista todos os usuários cadastrados

### Posts (`/api/posts`)

- `POST /api/posts/createPost` - Cria um novo post associado a um usuário
- `POST /api/posts/updatePost` - Atualiza título e corpo de um post existente
- `GET /api/posts/getPostById?id=<postId>&user_id=<userId>` - Retorna um post específico com informações de curtida do usuário
- `GET /api/posts/getAllPosts?user_id=<userId>` - Lista todos os posts com informações de curtida
- `GET /api/posts/getAllPostsByUserId?user_id=<id>` - Lista todos os posts de um usuário específico
- `GET /api/posts/getPostByTitle?title=<string>&user_id=<userId>` - Busca posts por título (busca parcial)
- `POST /api/posts/deletePost` - Remove um post do sistema
- `POST /api/posts/updatelikes` - Adiciona ou remove uma curtida de um post (toggle)

### Health Check

- `GET /health` - Endpoint para verificar o status da API

## Exemplos de Uso

O arquivo `api.http` contém exemplos completos de todas as requisições HTTP que podem ser testadas diretamente no VS Code com a extensão REST Client, ou importadas em ferramentas como Postman ou Insomnia.

## Segurança

- Senhas são criptografadas usando bcrypt antes do armazenamento
- Validação de dados de entrada em todos os endpoints
- Tratamento de erros robusto com mensagens apropriadas
- Suporte a upload de imagens em base64 para avatares de usuários
- Relacionamentos de chave estrangeira com CASCADE para integridade referencial
