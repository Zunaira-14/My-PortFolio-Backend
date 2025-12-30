import { Resend } from "resend";
import dotenv from "dotenv";
dotenv.config();
console.log(process.env.RESEND_API_KEY)
const resend = new Resend(process.env.RESEND_API_KEY);

export const sendEmail = async (from, subject, htmlTemplate,name) => {
 try {
 const data = await resend.emails.send({
 from: 'Mysite <onboarding@resend.dev>', // Fix: "Pindeat" → "PinDeats"
 to: ["zunairaabid140@gmail.com"],
 subject: subject,
 html: htmlTemplate,
 text: stripHtml(htmlTemplate),
 headers: {
 'X-Entity-Ref-ID': `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`, // Unique per email
 },
 tags: [
 {
 name: 'category',
 value: 'account_notification' // More specific
 },
 {
 name: 'type',
 value: 'suspension' // Add type tag
 }
 ]
 });
 return data;
 } catch (error) {
 console.error("Email sending failed:", error);
 throw error;
 }
};

// Improved HTML stripper
function stripHtml(html) {
 return html
 .replace(/<​style[^>]*>.*?<\/style>/gi, '') // Remove style tags
 .replace(/<​script[^>]*>.*?<\/script>/gi, '') // Remove script tags
 .replace(/<[^>]+>/g, '') // Remove HTML tags
 .replace(/\s+/g, ' ') // Normalize whitespace
 .replace(/&nbsp;/g, ' ') // Replace &nbsp;
 .replace(/&[a-z]+;/gi, '') // Remove HTML entities
 .trim();
}

// Seen by Abdul Hannan at 2:23 PM.
