import Fastify from "fastify"
import { TypeBoxTypeProvider } from "@fastify/type-provider-typebox"

import prismaPlugin from "./plugins/prisma.js"
import swaggerPlugin from "./plugins/swagger.js"
import { registerErrorHandler } from "./hooks/error-handler.js"
import { userRoutes } from "./modules/user/user.routes.js"

export async function buildApp() {
  const app = Fastify({ logger: true })
    .withTypeProvider<TypeBoxTypeProvider>()

  await app.register(prismaPlugin)
  await app.register(swaggerPlugin)

  registerErrorHandler(app)

  await app.register(userRoutes, { prefix: "/users" })

  return app
}