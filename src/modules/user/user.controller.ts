import { FastifyRequest, FastifyReply } from "fastify"
import { Static } from "@sinclair/typebox"
import { buildUserService } from "./user.service.js"
import { CreateUserSchema } from "./user.schema.js"


type CreateUserBody = Static<typeof CreateUserSchema>

export async function createUserController(
  request: FastifyRequest<{ Body: CreateUserBody }>,
  reply: FastifyReply
) {

    const service = buildUserService(request.server)
  
    const user = await service.create(request.body)
  
    return reply.code(201).send(user)

}

export async function listUsersController(
  request: FastifyRequest,
  reply: FastifyReply
) {
  const service = buildUserService(request.server)

  const users = await service.list()

  return reply.send(users)
}