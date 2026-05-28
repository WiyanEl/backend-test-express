export const validateUpdateProfile = (data: any) => {
  const { first_name, last_name } = data

  if (!first_name) {
    return "Nama Depan wajib diisi";
  }

  if (!last_name) {
    return "Nama Belakang wajib diisi";
  }
}