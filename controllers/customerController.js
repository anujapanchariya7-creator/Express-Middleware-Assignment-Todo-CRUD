import supabase from "../config/supabase.js";

export const registerCustomer = async (req, res) => {
  const { full_name, email, phone } = req.body;

  if (!full_name || !email || !phone) {
    return res.status(400).json({ error: "Missing required fields" });
  }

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

  res.status(201).json({ message: "Customer registered", customer: data });
};
