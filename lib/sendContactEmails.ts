import nodemailer from "nodemailer"

type ContactDetails = {
  name: string
  email: string
  phone?: string
  company?: string
  subject: string
  message: string
}

const smtpUser = process.env.SMTP_USER
const smtpPass = process.env.SMTP_PASS
const adminEmail = process.env.ADMIN_EMAIL

function requireEmailConfig() {
  if (!smtpUser || !smtpPass || !adminEmail) {
    throw new Error("Email configuration is incomplete. Set SMTP_USER, SMTP_PASS and ADMIN_EMAIL.")
  }
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    }
    return entities[character]
  })
}

export async function sendContactEmails(contact: ContactDetails) {
  requireEmailConfig()

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 465),
    secure: (process.env.SMTP_SECURE || "true") === "true",
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  })

  const safeName = escapeHtml(contact.name)
  const safeEmail = escapeHtml(contact.email)
  const safePhone = escapeHtml(contact.phone || "Not provided")
  const safeCompany = escapeHtml(contact.company || "Not provided")
  const safeSubject = escapeHtml(contact.subject)
  const safeMessage = escapeHtml(contact.message).replace(/\n/g, "<br />")

  await Promise.all([
    transporter.sendMail({
      from: `"A Sqaure Hub" <${smtpUser}>`,
      to: contact.email,
      cc: "devs856546@gmail.com",
      subject: `We received your message — A Sqaure Hub`,
      html: `
        <div style="background:#07070f;color:#f7f8ff;padding:32px;font-family:Arial,sans-serif">
          <div style="max-width:620px;margin:auto;background:#0d0d1b;border:1px solid #00f0ff;border-radius:18px;padding:28px">
            <h1 style="color:#00f0ff;margin-top:0">Thanks, ${safeName}!</h1>
            <p>We received your message about <strong>${safeSubject}</strong>.</p>
            <p>Our team will review your request and get back to you within 24 hours.</p>
            <p style="color:#a8acc7;margin-bottom:0">— A Sqaure Hub Team</p>
          </div>
        </div>
      `,
    }),
    transporter.sendMail({
      from: `"A Sqaure Hub" <${smtpUser}>`,
      to: adminEmail,
      cc: "devs856546@gmail.com",
      replyTo: contact.email,
      subject: `New contact: ${contact.subject}`,
      html: `
        <div style="background:#07070f;color:#f7f8ff;padding:32px;font-family:Arial,sans-serif">
          <div style="max-width:620px;margin:auto;background:#0d0d1b;border:1px solid #ff2bd6;border-radius:18px;padding:28px">
            <h1 style="color:#ff2bd6;margin-top:0">New contact request</h1>
            <p><strong>Name:</strong> ${safeName}</p>
            <p><strong>Email:</strong> ${safeEmail}</p>
            <p><strong>Phone:</strong> ${safePhone}</p>
            <p><strong>Company:</strong> ${safeCompany}</p>
            <p><strong>Subject:</strong> ${safeSubject}</p>
            <p><strong>Message:</strong><br />${safeMessage}</p>
          </div>
        </div>
      `,
    }),
  ])
}
