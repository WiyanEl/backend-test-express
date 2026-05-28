import prisma from "../../lib/prisma";
import { walletRepository } from "../../repositories/wallet.reporitory";
import { transactionRepository } from "../../repositories/transaction.repository";
import { serviceRepository } from "../../repositories/service.repository";
export const transactionService = async (userId, payload) => {
    const service = await serviceRepository.findByCode(payload.service_code);
    if (!service) {
        const err = new Error("Service ataus Layanan tidak ditemukan");
        err.statusCode = 404;
        throw err;
    }
    const wallet = await walletRepository.findByUserId(userId);
    if (!wallet || wallet.balance < service.service_tariff) {
        const err = new Error("Saldo tidak mencukupi");
        err.statusCode = 400;
        throw err;
    }
    const updatedWallet = await walletRepository.updateBalance(userId, wallet.balance - service.service_tariff);
    const transaction = await transactionRepository.create({
        user_id: userId,
        service_id: service.id,
        invoice_number: await generateInvoice(prisma),
        amount: service.service_tariff,
        transaction_type: "PAYMENT",
        description: service.service_name
    });
    return {
        invoice_number: transaction.invoice_number,
        service_code: service.service_code,
        service_name: service.service_name,
        transaction_type: transaction.transaction_type,
        total_amount: service.service_tariff,
        created_on: transaction.created_at
    };
};
export const generateInvoice = async (prisma) => {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, "0");
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const year = now.getFullYear();
    const datePart = `${day}${month}${year}`;
    const start = new Date(year, now.getMonth(), now.getDate());
    const end = new Date(year, now.getMonth(), now.getDate() + 1);
    const count = await prisma.transaction.count({
        where: {
            created_at: {
                gte: start,
                lt: end
            }
        }
    });
    const sequence = String(count + 1).padStart(3, "0");
    return `INV${datePart}-${sequence}`;
};
export const historyService = async (userId, offset, limit) => {
    const transactions = await transactionRepository.findAllByUserId(userId, offset, limit);
    if (!transactions || transactions.length === 0) {
        const err = new Error("Riwayat transaksi tidak ditemukan");
        err.statusCode = 404;
        throw err;
    }
    const results = transactions.map((transaction) => ({
        invoice_number: transaction.invoice_number,
        transaction_type: transaction.transaction_type,
        description: transaction.description,
        total_amount: transaction.amount,
        created_on: transaction.created_at,
    }));
    return {
        offset: 0,
        limit: limit || transactions.length,
        records: results
    };
};
