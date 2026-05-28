import { walletRepository } from "../../repositories/wallet.reporitory";
export const getBalanceService = async (userId) => {
    const wallet = await walletRepository.findByUserId(userId);
    if (!wallet) {
        const err = new Error("Wallet tidak ditemukan");
        err.statusCode = 404;
        throw err;
    }
    return wallet.balance;
};
