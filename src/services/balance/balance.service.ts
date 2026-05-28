import { walletRepository } from "../../repositories/wallet.reporitory"

export const getBalanceService = async (userId: number) => {
  const wallet = await walletRepository.findByUserId(userId)

  if (!wallet) {
    const err = new Error("Wallet tidak ditemukan")
    ;(err as any).statusCode = 404
    throw err
  }

  return wallet.balance
}