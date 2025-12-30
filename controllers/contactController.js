
import Contact from "../models/contactModel.js";
import { Resend } from "resend";
import EmailTemplate from "../templates/EmailTemplate.js";
import { sendEmail } from "../config/sendMail.js";

export const createMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      console.log("❌ Validation failed: Missing fields");
      return res.status(400).json({ error: "All fields are required" });
    }

    //  Prepare email
    const htmlContent = EmailTemplate({ name, email, subject, message });

    //  Send email using Resend
    if (process.env.RESEND_API_KEY) {

      console.log("📧 Sending email to:", email);
       const response = await sendEmail(email, `New Contact Message from ${name}`, htmlContent);

       console.log(("✅ Email sent! Response:", response));
      

      // console.log("✅ Email sent! Response:", emailResponse);
    } else {
      console.log("⚠️ RESEND_API_KEY not found – email skipped");
    }

    // ✅ Save to DB
    // const newMessage = await Contact.create({ name, email, subject, message });

    // console.log("💾 Message saved to DB:", newMessage._id);

    return res.status(201).json({
      success: true,
      message: "Message sent successfully",
      // data: newMessage,
    });
  } catch (error) {
    console.error("❌ Contact Error:", error);
    return res.status(500).json({ error: "Server Error" });
  }
};

export const getAllMessages = async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: messages });
  } catch (error) {
    res.status(500).json({ error: "Server Error" });
  }
};

export const getSingleMessage = async (req, res) => {
  try {
    const message = await Contact.findById(req.params.id);
    if (!message) return res.status(404).json({ error: "Message not found" });
    res.status(200).json({ success: true, data: message });
  } catch (error) {
    res.status(500).json({ error: "Server Error" });
  }
};

export const deleteMessage = async (req, res) => {
  try {
    const message = await Contact.findByIdAndDelete(req.params.id);
    if (!message) return res.status(404).json({ error: "Message not found" });
    res.status(200).json({ success: true, message: "Message deleted" });
  } catch (error) {
    res.status(500).json({ error: "Server Error" });
  }
};
