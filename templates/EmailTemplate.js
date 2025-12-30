export default function EmailTemplate({ name, email, subject, message }) {
  return `
  <div style="background-color:#f3f4f6;padding:40px;font-family:Arial,sans-serif;">
    <div style="max-width:600px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 0 10px rgba(0,0,0,0.1);">
      <div style="background-color:#4f46e5;color:#fff;text-align:center;padding:24px;">
        <h1 style="margin:0;">New Contact Message</h1>
      </div>
      <div style="padding:32px;color:#374151;line-height:1.6;">
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        ${subject ? `<p><strong>Subject:</strong> ${subject}</p>` : ""}
        <p><strong>Message:</strong> ${message}</p>
      </div>
      <div style="background-color:#f9fafb;text-align:center;padding:16px;font-size:12px;color:#6b7280;">
        © 2025 Your App. All rights reserved.
      </div>
    </div>
  </div>
  `;
}
