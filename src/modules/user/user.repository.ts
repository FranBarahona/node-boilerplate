import { FastifyInstance } from "fastify"
import { CreateUserInput } from "./user.types.js"

export function buildUserRepository(app: FastifyInstance) {
  return {
    async create(data: CreateUserInput) {
      return app.prisma.user.create({ data })
    },

    async findAll() {
      return app.prisma.user.findMany()
    },

    async findByEmail(email: string) {
      return app.prisma.user.findUnique({
        where: { email }
      })
    }
  }
}