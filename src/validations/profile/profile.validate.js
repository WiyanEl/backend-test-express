export const validateUpdateProfile = (data) => {
    const { first_name, last_name } = data;
    if (!first_name) {
        return "Nama Depan wajib diisi";
    }
    if (!last_name) {
        return "Nama Belakang wajib diisi";
    }
};
