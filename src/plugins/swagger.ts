import fp from "fastify-plugin"
import swagger from "@fastify/swagger"
import swaggerUI from "@fastify/swagger-ui"
import { FastifyInstance } from "fastify"

export default fp(async (app : FastifyInstance) => {
  await app.register(swagger, {
    openapi: {
      info: {
        title: "Node Boilerplate API",
        version: "1.0.0"
      }
    }
  })

  await app.register(swaggerUI, {
    routePrefix: "/docs"
  })
})