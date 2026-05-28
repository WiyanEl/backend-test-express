import { getAllServiceService } from "../../services/service/service.service";
import { successResponse, errorResponse } from '../../utils/response';
export const getAllService = async (req, res) => {
    try {
        const result = await getAllServiceService();
        return successResponse(res, result, 'Sukses');
    }
    catch (error) {
        const err = error;
        const statusCode = err.statusCode || 500;
        return errorResponse(res, err.message, statusCode);
    }
};
