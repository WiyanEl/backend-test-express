import jwt from "jsonwebtoken";
import { errorResponse } from '../utils/response';
export const middleware = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            return errorResponse(res, "Token tidak ditemukan", 401, 108);
        }
        const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    }
    catch (error) {
        return errorResponse(res, "Token tidak tidak valid atau kadaluwarsa", 401, 108);
    }
};
