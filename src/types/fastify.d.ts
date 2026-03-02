import { PrismaClient } from "@prisma/client/extension";

declare module "fastify" {
  interface FastifyInstance {
    prisma: PrismaClient
  }
}