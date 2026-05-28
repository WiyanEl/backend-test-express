import prisma from '../../lib/prisma'

export const walletRepository = {
  findByUserId: async (userId: number) => {
    return prisma.wallet.findUnique({ where: { user_id: userId } })
  },
  topup: async (userId: number, amount: number) => {
    return prisma.wallet.upsert({
      where: { user_id: userId },
      update: { balance: { increment: amount } },
      create: { user_id: userId, balance: amount },
    })
  },
  updateBalance: async (userId: number, amount: number) => {
    return prisma.wallet.update({
      where: { user_id: userId },
      data: { balance: amount },
    })
  }
}