import supabase from "../config/supabase.js";
import { validateCustomer } from "../validations/customerValidation.js";

// REGISTER CUSTOMER
export const registerCustomer = async (req, res) => {
  const errorMsg = validateCustomer(req.body);
  if (errorMsg) {
    return res.status(400).json({ error: errorMsg });
  }

  const { full_name, email, phone } = req.body;

  // Check duplicate email
  const { data: existing } = await supabase
    .from("customers")
    .select("id")
    .eq("email", email)
    .single();

  if (existing) {
    return res.status(409).json({ error: "Email already registered" });
  }

  const { data, error } = await supabase
    .from("customers")
    .insert([{ full_name, email, phone }])
    .select();

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.status(201).json({
    message: "Customer registered successfully",
    customer: data[0]
  });
};

// DELETE CUSTOMER (CASCADE DELETE)
export const deleteCustomer = async (req, res) => {
  const { customerId } = req.params;

  const { error } = await supabase
    .from("customers")
    .delete()
    .eq("id", customerId);

  if (error) {
    return res.status(404).json({ error: "Customer not found" });
  }

  res.json({
    message: "Customer deleted (orders deleted automatically)"
  });
};
