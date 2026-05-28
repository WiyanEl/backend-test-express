import prisma from '../lib/prisma';
export const serviceRepository = {
    findAll: async () => {
        return prisma.service.findMany();
    },
    findByCode: async (code) => {
        return prisma.service.findUnique({ where: { service_code: code } });
    }
};
