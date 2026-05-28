import { userRepository } from "../../repositories/user.repository";
export const getProfileService = async (userId) => {
    const user = await userRepository.findById(userId);
    if (!user) {
        const err = new Error("User tidak ditemukan");
        err.statusCode = 404;
        throw err;
    }
    return {
        email: user.email,
        first_name: user.first_name,
        last_name: user.last_name,
        profile_image: user.profile_image ?? null
    };
};
export const updateProfileService = async (userId, payload) => {
    const user = await userRepository.findById(userId);
    if (!user) {
        const err = new Error("User tidak ditemukan");
        err.statusCode = 404;
        throw err;
    }
    const updatedUser = await userRepository.update(userId, payload);
    return {
        email: updatedUser.email,
        first_name: updatedUser.first_name,
        last_name: updatedUser.last_name,
        profile_image: updatedUser.profile_image ?? null
    };
};
export const uploadProfileImageService = async (userId, filename) => {
    const updatedUser = await userRepository.update(userId, { profile_image: filename });
    return {
        email: updatedUser.email,
        first_name: updatedUser.first_name,
        last_name: updatedUser.last_name,
        profile_image: updatedUser.profile_image
    };
};
