export function buildUserRepository(app) {
    return {
        async create(data) {
            return app.prisma.user.create({ data });
        },
        async findAll() {
            return app.prisma.user.findMany();
        },
        async findByEmail(email) {
            return app.prisma.user.findUnique({
                where: { email }
            });
        }
    };
}
