export const validateTopup = (data) => {
    const { top_up_amount } = data;
    if (!top_up_amount) {
        return "Paramter amount hanya boleh angka dan tidak boleh lebih kecil dari 0";
    }
    if (top_up_amount <= 0) {
        return "Paramter amount hanya boleh angka dan tidak boleh lebih kecil dari 0";
    }
};
