import { getAllBannerService } from "../../services/banner/banner.service";
import { successResponse, errorResponse } from '../../utils/response';
export const getAllBanner = async (req, res) => {
    try {
        const result = await getAllBannerService();
        return successResponse(res, result, 'Sukses');
    }
    catch (error) {
        const err = error;
        const statusCode = err.statusCode || 500;
        return errorResponse(res, err.message, statusCode);
    }
};
