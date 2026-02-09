## Agenda para Consultórios 🩺

API de agendamentos para consultórios médicos/odontológicos, permitindo cadastro de usuários (clientes e prestadores), criação de agendamentos e consulta de disponibilidade diária de horários.

### Tecnologias usadas

- **Node.js**: Runtime JavaScript/TypeScript no servidor.
- **Fastify**: Framework HTTP rápido e focado em performance.
- **TypeScript**: Tipagem estática para melhor manutenção e segurança.
- **Prisma ORM**: Acesso ao banco de dados PostgreSQL de forma tipada.
- **PostgreSQL (Neon)**: Banco de dados relacional em nuvem.
- **Zod**: Validação de dados de entrada (body, params, query).
- **date-fns**: Manipulação de datas (validações e regras de horário).
- **JWT (via @fastify/jwt)**: Autenticação e autorização (quando configurado).

### Como rodar o projeto localmente

#### 1. Pré-requisitos

- **Node.js** 18+ instalado
- **npm** ou **yarn**
- Um banco **PostgreSQL** (pode ser Neon ou local)

#### 2. Clonar o repositório

```bash
git clone https://github.com/seu-usuario/seu-repo.git
cd seu-repo
```

#### 3. Instalar dependências

```bash
npm install
```

#### 4. Configurar variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```bash
cp .env.example .env
```

Edite o `.env` com os valores reais:

```bash
DATABASE_URL="postgresql://user:password@host:5432/database?sslmode=require"
JWT_SECRET="uma_senha_bem_grande_e_aleatoria"
```

#### 5. Rodar as migrações do Prisma

```bash
npx prisma migrate dev
```

Isso vai criar/atualizar as tabelas no banco de dados.

#### 6. Rodar em modo desenvolvimento

```bash
npm run dev
```

A API ficará disponível em:

- `http://localhost:3333`

### Documentação Swagger

Após subir o servidor localmente, acesse:

- **Swagger UI**: `http://localhost:3333/docs`

Em produção (Render), o link será algo como:

- **Swagger UI (produção)**: `https://seu-servico.onrender.com/docs`

### Rotas principais (exemplos)

- **Healthcheck**:  
  - `GET /healthcheck`

- **Usuários**:  
  - `POST /users` — criação de usuário (cliente ou prestador)

- **Agendamentos**:  
  - `POST /appointments` — criação de agendamento  
  - `GET /providers/:providerId/day-availability?day=10&month=2&year=2026` — disponibilidade diária

### Deploy

Este projeto foi pensado para ser facilmente deployado em:

- **Render.com** para a API Node.js/Fastify.
- **Neon.tech** para o banco PostgreSQL em nuvem.

No Render, lembre-se de configurar as variáveis de ambiente:

- `DATABASE_URL`
- `JWT_SECRET`

