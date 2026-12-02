"use server";

import { Resend } from "resend";
import { contactSchema, toFieldErrors, type ContactState } from "@/lib/contact-schema";
import { site } from "@/data/site";

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real users never see or fill this field. Pretend success so bots move on.
  if (formData.get("company")) {
    return { status: "success" };
  }

  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    message: String(formData.get("message") ?? ""),
  };

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      fieldErrors: toFieldErrors(parsed.error),
      fields: raw,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not set.");
    return {
      status: "error",
      message: "The contact form isn't configured yet. Please reach out via one of the links instead.",
      fields: raw,
    };
  }

  const { name, email, message } = parsed.data;
  // Until you verify a domain in Resend, the default sender can only deliver to your own Resend account email.
  const from = process.env.CONTACT_FROM_EMAIL ?? "Portfolio Contact <onboarding@resend.dev>";

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `New message from ${name} via ${site.name}'s site`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });
    if (error) throw new Error(error.message);
  } catch (err) {
    console.error("Contact form: failed to send email", err);
    return {
      status: "error",
      message: "Something went wrong sending your message. Please try again in a moment.",
      fields: raw,
    };
  }

  return { status: "success" };
}
