import { registerService, loginService } from '../../services/auth/auth.service';
import { successResponse, errorResponse } from '../../utils/response';
import { validateRegister, validateLogin } from '../../validations/auth/auth.validate';
export const register = async (req, res) => {
    try {
        const validationError = validateRegister(req.body);
        if (validationError) {
            return errorResponse(res, validationError, 400);
        }
        const user = await registerService(req.body);
        return successResponse(res, null, 'Registrasi berhasil silahkan login');
    }
    catch (error) {
        const err = error;
        const statusCode = err.statusCode || 500;
        return errorResponse(res, err.message, statusCode);
    }
};
export const login = async (req, res) => {
    try {
        const validationError = validateLogin(req.body);
        if (validationError) {
            return errorResponse(res, validationError, 400);
        }
        const { token, user } = await loginService(req.body);
        return successResponse(res, { token }, 'Login Sukses');
    }
    catch (error) {
        const err = error;
        const statusCode = err.statusCode || 500;
        return errorResponse(res, err.message, statusCode);
    }
};
