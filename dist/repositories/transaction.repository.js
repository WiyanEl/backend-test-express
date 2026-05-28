import prisma from '../lib/prisma';
export const transactionRepository = {
    create: async (data) => {
        return prisma.transaction.create({ data });
    },
    findAllByUserId: async (userId, offset, limit) => {
        return prisma.transaction.findMany({
            where: { user_id: userId },
            orderBy: { created_at: "desc" },
            skip: offset,
            take: limit
        });
    }
};
