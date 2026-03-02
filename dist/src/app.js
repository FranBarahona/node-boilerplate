import Fastify from "fastify";
import prismaPlugin from "./plugins/prisma";
import swaggerPlugin from "./plugins/swagger";
import { registerErrorHandler } from "./hooks/error-handler";
import { userRoutes } from "./modules/user/user.routes";
export async function buildApp() {
    const app = Fastify({ logger: true })
        .withTypeProvider();
    await app.register(prismaPlugin);
    await app.register(swaggerPlugin);
    registerErrorHandler(app);
    await app.register(userRoutes, { prefix: "/users" });
    return app;
}
