import { FastifyInstance } from 'fastify';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function userRoutes(app: FastifyInstance) {
  app.post('/users', async (request, reply) => {
    const createUserBody = z.object({
      name: z.string(),
      email: z.string().email(),
      password: z.string().min(6),
      is_provider: z.boolean().default(false),
    });

    const { name, email, password, is_provider } = createUserBody.parse(request.body);
    const password_hash = await bcrypt.hash(password, 8);

    await prisma.user.create({
      data: { name, email, password_hash, is_provider },
    });

    return reply.status(201).send();
  });
}