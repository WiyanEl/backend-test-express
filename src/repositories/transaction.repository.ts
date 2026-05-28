import prisma from '../lib/prisma'

export const transactionRepository = {
  create: async(data: {
    user_id: number
    amount: number
    transaction_type: "TOPUP" | "PAYMENT",
    invoice_number: string
    service_id?: number
    description?: string
  }) => {
    return prisma.transaction.create({ data })
  },
  findAllByUserId: async (userId: number, offset: number, limit?: number) => {
    return prisma.transaction.findMany({
      where: { user_id: userId },
      orderBy: { created_at: "desc" },
      skip: offset,
      take: limit
    })
  }
}