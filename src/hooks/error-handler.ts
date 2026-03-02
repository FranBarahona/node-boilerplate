import { FastifyError, FastifyInstance, FastifyReply, FastifyRequest } from "fastify"
import { AppError } from "../utils/errors.js"
import { PrismaClient } from "@prisma/client/extension"


export function registerErrorHandler(app: FastifyInstance) {
  app.setErrorHandler((error: FastifyError, request: FastifyRequest, reply: FastifyReply) => {
    request.log.error(error)
    if (error instanceof AppError) {
      return reply.status(error.statusCode).send({
        message: error.message
      })
    }

  
    if (error instanceof PrismaClient.PrismaClientKnownRequestError) {
      if (error.code === "P2002") {
        return reply.status(409).send({
          message: "Unique constraint violation"
        })
      }
    }

    if ((error as any).validation) {
      return reply.status(400).send({
        message: "Validation error",
        issues: (error as any).validation
      })
    }

    return reply.status(500).send({
      message: "Internal server error"
    })
  })
}