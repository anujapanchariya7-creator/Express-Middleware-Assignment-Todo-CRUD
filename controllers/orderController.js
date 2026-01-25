import supabase from "../config/supabase.js";
import { validateOrder } from "../validations/orderValidation.js";

// CREATE ORDER
export const createOrder = async (req, res) => {
  const errorMsg = validateOrder(req.body);
  if (errorMsg) {
    return res.status(400).json({ error: errorMsg });
  }

  const { product_name, quantity, price, customerId } = req.body;

  // Check customer exists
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

  res.status(201).json({
    message: "Order created",
    order: data[0]
  });
};

// GET CUSTOMER ORDERS
export const getCustomerOrders = async (req, res) => {
  const { customerId } = req.params;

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
    .select("*")
    .eq("customer_id", customerId);

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json({ orders: data });
};

// UPDATE ORDER
export const updateOrder = async (req, res) => {
  const { orderId } = req.params;
  const { quantity, price, order_status } = req.body;

  const { data: order } = await supabase
    .from("orders")
    .select("id")
    .eq("id", orderId)
    .single();

  if (!order) {
    return res.status(404).json({ error: "Order not found" });
  }

  const { error } = await supabase
    .from("orders")
    .update({ quantity, price, order_status })
    .eq("id", orderId);

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json({ message: "Order updated successfully" });
};

// DELETE ORDER
export const deleteOrder = async (req, res) => {
  const { orderId } = req.params;

  const { error } = await supabase
    .from("orders")
    .delete()
    .eq("id", orderId);

  if (error) {
    return res.status(404).json({ error: "Order not found" });
  }

  res.json({ message: "Order deleted successfully" });
};
