import prisma from "../../lib/prisma";
import { walletRepository } from "../../repositories/wallet.reporitory";
import { transactionRepository } from "../../repositories/transaction.repository";
import { generateInvoice } from '../transaction/transaction.service';
export const topupService = async (userId, payload) => {
    const { top_up_amount } = payload;
    const wallet = await walletRepository.topup(userId, top_up_amount);
    await transactionRepository.create({
        user_id: userId,
        amount: top_up_amount,
        transaction_type: "TOPUP",
        invoice_number: await generateInvoice(prisma)
    });
    return {
        balance: wallet.balance
    };
};
