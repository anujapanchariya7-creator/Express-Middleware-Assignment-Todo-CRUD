export const validateCustomer = (data) => {
  const { full_name, email, phone } = data;

  if (!full_name || !email || !phone) {
    return "Full name, email and phone are required";
  }

  return null;
};
