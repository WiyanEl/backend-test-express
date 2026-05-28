export const transactionValidation = (data) => {
    const { service_code } = data;
    if (!service_code) {
        return "Kode layanan wajib diisi";
    }
};
