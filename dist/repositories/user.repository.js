import prisma from '../lib/prisma';
export const userRepository = {
    findByEmail: async (email) => {
        return prisma.user.findUnique({
            where: { email }
        });
    },
    findById: async (id) => {
        return prisma.user.findUnique({
            where: { id }
        });
    },
    create: async (data) => {
        return prisma.user.create({
            data
        });
    },
    update: async (id, data) => {
        return prisma.user.update({
            where: { id },
            data
        });
    }
};
