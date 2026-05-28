import { getBalanceService } from "../../services/balance/balance.service";
import { successResponse, errorResponse } from '../../utils/response';
export const getBalance = async (req, res) => {
    try {
        const user = req.user;
        const balance = await getBalanceService(user.userId);
        return successResponse(res, { balance }, 'Get Balance Berhasil');
    }
    catch (error) {
        const err = error;
        const statusCode = err.statusCode || 500;
        return errorResponse(res, err.message, statusCode);
    }
};
