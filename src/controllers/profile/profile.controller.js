import { getProfileService, updateProfileService, uploadProfileImageService } from "../../services/profile/profile.service";
import { successResponse, errorResponse } from '../../utils/response';
import { validateUpdateProfile } from '../../validations/profile/profile.validate';
export const profile = async (req, res) => {
    try {
        const userPayload = req.user;
        const result = await getProfileService(userPayload.userId);
        return successResponse(res, result, 'Sukses');
    }
    catch (error) {
        const err = error;
        const statusCode = err.statusCode || 500;
        return errorResponse(res, err.message, statusCode);
    }
};
export const update = async (req, res) => {
    try {
        const userPayload = req.user;
        const validationError = validateUpdateProfile(req.body);
        if (validationError) {
            return errorResponse(res, validationError, 400);
        }
        const result = await updateProfileService(userPayload.userId, req.body);
        return successResponse(res, result, 'Update Pofile berhasil');
    }
    catch (error) {
        const err = error;
        const statusCode = err.statusCode || 500;
        return errorResponse(res, err.message, statusCode);
    }
};
export const uploadProfileImage = async (req, res) => {
    try {
        const userPayload = req.user;
        if (!req.file) {
            return errorResponse(res, 'File image wajib diupload', 400);
        }
        const result = await uploadProfileImageService(userPayload.userId, req.file.filename);
        return successResponse(res, result, 'Update Profile Image berhasil');
    }
    catch (error) {
        const err = error;
        return errorResponse(res, err.message, err.statusCode || 500);
    }
};
