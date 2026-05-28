import prisma from '../lib/prisma';
export const walletRepository = {
    findByUserId: async (userId) => {
        return prisma.wallet.findUnique({ where: { user_id: userId } });
    },
    topup: async (userId, amount) => {
        return prisma.wallet.upsert({
            where: { user_id: userId },
            update: { balance: { increment: amount } },
            create: { user_id: userId, balance: amount },
        });
    },
    updateBalance: async (userId, amount) => {
        return prisma.wallet.update({
            where: { user_id: userId },
            data: { balance: amount },
        });
    }
};
