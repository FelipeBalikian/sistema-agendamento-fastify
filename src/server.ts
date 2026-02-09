import Fastify from 'fastify';
import { PrismaClient } from '@prisma/client';
import swagger from '@fastify/swagger';
import swaggerUI from '@fastify/swagger-ui';
import { userRoutes } from './routes/create-user';
import { appointmentRoutes } from './routes/create-appointment';

const app = Fastify({
  logger: true,
});

const prisma = new PrismaClient();

// Configuração do Swagger (OpenAPI)
app.register(swagger, {
  openapi: {
    info: {
      title: 'Agenda para Consultórios - API',
      description: 'API de agendamentos (clientes, prestadores, horários).',
      version: '1.0.0',
    },
  },
});

// Swagger UI em /docs
app.register(swaggerUI, {
  routePrefix: '/docs',
  uiConfig: {
    docExpansion: 'list',
    deepLinking: false,
  },
});

// Rota de teste: Acesse http://localhost:3333/healthcheck
app.get('/healthcheck', async () => {
  return { status: 'ok', message: 'Servidor rodando perfeitamente!' };
});

// Registro das rotas de domínio
app.register(userRoutes);
app.register(appointmentRoutes);

const start = async () => {
  try {
    const port = Number(process.env.PORT) || 3333;

    await app.listen({ port, host: '0.0.0.0' });
    console.log(`🚀 Servidor rodando na porta ${port}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();