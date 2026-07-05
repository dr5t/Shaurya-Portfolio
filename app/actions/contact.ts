"use server";

import { Resend } from 'resend';

export async function submitContactForm(formData: FormData) {
  try {
    const resendApiKey = process.env.RESEND_API_KEY;
    // Fallback to the email you logged into Web3Forms with, or override via Vercel env var
    const sendToEmail = process.env.RESEND_TO_EMAIL || "tiwarishaurya395@gmail.com"; 
    
    if (!resendApiKey) {
      console.error("Missing RESEND_API_KEY on server");
      return { success: false, message: "Server configuration error" };
    }

    const resend = new Resend(resendApiKey);

    const name = (formData.get("name") as string) || "Not provided";
    const email = (formData.get("email") as string) || "Not provided";
    const whatsapp = (formData.get("whatsapp") as string) || "Not provided";
    const subject = (formData.get("subject") as string) || "No Subject";
    const message = (formData.get("message") as string) || "No message provided.";

    const { data, error } = await resend.emails.send({
      // Resend uses this default testing domain to send emails for free
      from: 'Portfolio Contact Form <onboarding@resend.dev>',
      to: sendToEmail,
      subject: `New Portfolio Message: ${subject}`,
      html: `
        <h2>New Message from your Portfolio</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>WhatsApp:</strong> ${whatsapp}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <hr />
        <p><strong>Message:</strong><br />${message.replace(/\n/g, '<br />')}</p>
      `,
    });

    if (error) {
      console.error("Resend API Error:", error);
      return { success: false, message: error.message };
    }

    return { success: true, message: "Message sent successfully" };
  } catch (error) {
    console.error("Server Action Error:", error);
    return { success: false, message: "Internal Server Error" };
  }
}
