import { FastifyPluginAsync } from "fastify"
import { CreateUserSchema, UserSchema } from "./user.schema.js"
import { createUserController, listUsersController } from "./user.controller.js"


export const userRoutes: FastifyPluginAsync = async (app) => {
  app.addSchema(UserSchema)
  app.addSchema(CreateUserSchema)

  app.post(
    "/",
    {
      schema: {
        tags: ["Users"],
        body: { $ref: "CreateUser#" },
        response: {
          201: { $ref: "User#" }
        }
      }
    },
    createUserController
  )

  app.get(
    "/",
    {
      schema: {
        tags: ["Users"],
        response: {
          200: {
            type: "array",
            items: { $ref: "User#" }
          }
        }
      }
    },
    listUsersController
  )
}