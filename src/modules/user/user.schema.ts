import { Type } from "@sinclair/typebox"

export const UserSchema = Type.Object(
  {
    id: Type.String({ format: "uuid" }),
    email: Type.String({ format: "email" }),
    name: Type.String()
  },
  { $id: "User" }
)

export const CreateUserSchema = Type.Object(
  {
    email: Type.String({ format: "email" }),
    name: Type.String({ minLength: 2 })
  },
  { $id: "CreateUser" }
)