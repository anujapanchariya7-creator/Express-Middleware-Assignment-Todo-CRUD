export const validateOrder = (data) => {
  const { product_name, quantity, price, customerId } = data;

  if (!product_name || !quantity || !price || !customerId) {
    return "All order fields are required";
  }

  if (quantity <= 0 || price <= 0) {
    return "Quantity and price must be greater than zero";
  }

  return null;
};
