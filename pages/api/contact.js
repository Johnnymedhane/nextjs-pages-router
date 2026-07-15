import { supabase } from "@/lib/supabase";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ success: false, message: "Method not allowed" });
    return;
  }

  const contactData = req.body;
  const {error} = await supabase.from('contact').insert([contactData]);

  if (error) {
    // Error message
    res.status(500).json({success: false, message: "There was an error submitting your message. Please try again later."});
    return;
  }
  // Successful message
  res.status(200).json({success: true, message: "Thank you for your message! We will get back to you shortly."});

}