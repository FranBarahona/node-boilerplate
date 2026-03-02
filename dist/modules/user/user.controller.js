import { buildUserService } from "./user.service.js";
export async function createUserController(request, reply) {
    const service = buildUserService(request.server);
    const user = await service.create(request.body);
    return reply.code(201).send(user);
}
export async function listUsersController(request, reply) {
    const service = buildUserService(request.server);
    const users = await service.list();
    return reply.send(users);
}
