import { FastifyInstance } from 'fastify';
import { z } from 'zod';
import { startOfHour, isBefore, startOfDay, endOfDay, isAfter } from 'date-fns';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function appointmentRoutes(app: FastifyInstance) {
  // Criação de agendamento
  app.post('/appointments', async (request, reply) => {
    const createAppointmentBody = z.object({
      providerId: z.string().uuid(),
      clientId: z.string().uuid(),
      date: z.string().datetime(), // ISO 8601 (ex: 2026-02-10T14:30:00.000Z)
    });

    const { providerId, clientId, date } = createAppointmentBody.parse(
      request.body,
    );

    const appointmentDate = startOfHour(new Date(date));

    if (isBefore(appointmentDate, new Date())) {
      return reply
        .status(400)
        .send({ message: 'Não é possível criar agendamentos em datas passadas.' });
    }

    const conflictingAppointment = await prisma.appointment.findFirst({
      where: {
        provider_id: providerId,
        date: appointmentDate,
      },
    });

    if (conflictingAppointment) {
      return reply
        .status(400)
        .send({ message: 'Este horário já está ocupado para este prestador.' });
    }

    const appointment = await prisma.appointment.create({
      data: {
        provider_id: providerId,
        client_id: clientId,
        date: appointmentDate,
      },
    });

    return reply.status(201).send(appointment);
  });

  // Disponibilidade diária do prestador
  app.get('/providers/:providerId/day-availability', async (request, reply) => {
    const paramsSchema = z.object({
      providerId: z.string().uuid(),
    });

    const querySchema = z.object({
      day: z.coerce.number().int().min(1).max(31),
      month: z.coerce.number().int().min(1).max(12),
      year: z.coerce.number().int().min(1900),
    });

    const { providerId } = paramsSchema.parse(request.params);
    const { day, month, year } = querySchema.parse(request.query);

    const date = new Date(year, month - 1, day);

    // Buscar todos os agendamentos desse prestador naquele dia
    const appointments = await prisma.appointment.findMany({
      where: {
        provider_id: providerId,
        date: {
          gte: startOfDay(date),
          lte: endOfDay(date),
        },
      },
    });

    // Horário comercial: 08:00 até 18:00 (inclusive)
    const startHour = 8;
    const endHour = 18;
    const hoursArray = Array.from(
      { length: endHour - startHour + 1 },
      (_, index) => startHour + index,
    );

    const currentDate = new Date();

    const availability = hoursArray.map((hour) => {
      const compareDate = new Date(year, month - 1, day, hour, 0, 0);

      const appointmentInHour = appointments.find(
        (appointment: { date: Date }) => appointment.date.getHours() === hour,
      );

      const available =
        !appointmentInHour && isAfter(compareDate, currentDate);

      return {
        hour,
        available,
      };
    });

    return reply.send({
      providerId,
      day,
      month,
      year,
      availability,
    });
  });
}

