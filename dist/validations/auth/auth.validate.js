export const validateRegister = (body) => {
    const { first_name, last_name, email, password } = body;
    if (!first_name) {
        return "Nama Depan wajib diisi";
    }
    if (!last_name) {
        return "Nama Belakang wajib diisi";
    }
    if (!email) {
        return "Email wajib diisi";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return "Paramter email tidak sesuai format";
    }
    if (!password) {
        return "Password wajib diisi";
    }
    if (password.length < 8) {
        return "Password minimal 8 karakter";
    }
    return null;
};
export const validateLogin = (body) => {
    const { email, password } = body;
    if (!email) {
        return "Email wajib diisi";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return "Paramter email tidak sesuai format";
    }
    if (!password) {
        return "Password wajib diisi";
    }
    if (password.length < 8) {
        return "Password minimal 8 karakter";
    }
};
