import { FastifyInstance } from "fastify"
import { buildUserRepository } from "./user.repository.js"
import { CreateUserInput } from "./user.types.js"
import { AppError } from "../../utils/errors.js"


export function buildUserService(app: FastifyInstance) {
  const repo = buildUserRepository(app)

  return {
    async create(data: CreateUserInput) {
      const existing = await repo.findByEmail(data.email)

      if (existing) {
        throw new AppError("Email already exists", 409)
      }

      return repo.create(data)
    },

    async list() {
      return repo.findAll()
    }
  }
}