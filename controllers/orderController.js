export const createOrder = async (req, res) => {
  const { product_name, quantity, price, customerId } = req.body;

  if (!product_name || !quantity || !price || !customerId) {
    return res.status(400).json({ error: "All fields required" });
  }

  const { data: customer } = await supabase
    .from("customers")
    .select("id")
    .eq("id", customerId)
    .single();

  if (!customer) {
    return res.status(404).json({ error: "Customer not found" });
  }

  const { data, error } = await supabase
    .from("orders")
    .insert([{
      product_name,
      quantity,
      price,
      customer_id: customerId
    }])
    .select();

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.status(201).json({ message: "Order created", order: data });
};
