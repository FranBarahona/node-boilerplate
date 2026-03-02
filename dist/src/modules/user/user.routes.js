import { createUserController, listUsersController } from "./user.controller";
import { UserSchema, CreateUserSchema } from "./user.schema";
export const userRoutes = async (app) => {
    app.addSchema(UserSchema);
    app.addSchema(CreateUserSchema);
    app.post("/", {
        schema: {
            tags: ["Users"],
            body: { $ref: "CreateUser#" },
            response: {
                201: { $ref: "User#" }
            }
        }
    }, createUserController);
    app.get("/", {
        schema: {
            tags: ["Users"],
            response: {
                200: {
                    type: "array",
                    items: { $ref: "User#" }
                }
            }
        }
    }, listUsersController);
};
